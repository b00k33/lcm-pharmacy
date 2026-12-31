# LCM — the patient workflow law (moved word for word out of CLAUDE.md, 2026-12-01)

Standing rules, same rank as the ★ rules in `CLAUDE.md`. "This file" and "further down" in the text below mean
`CLAUDE.md` where the rule they point to is not here.

<!-- ============================================================ -->
# ★★★ PATIENT WORKFLOW — THE LAW (her design, 2026-10-10) ★★★
<!-- ============================================================ -->
> **Read this before touching ANY patient page** (Patient details, Ren,
> Medical history, Supplements, Blood tests, Today's visit,
> Cycle, Tongue, Pulse, Abdomen, Fang Bing Ren, Treatment Care Plan,
> Treatment, Dispense). It fixes the **order, names, repetition and data flow**
> of those pages. It does NOT fix the widgets (stage/tab/rail mechanics are an
> implementation detail, Phase 1). If a request conflicts with it, **ask her,
> then update this section** — never quietly drift. Every line below is her
> pick from the design session (12 popups + two visual guides); do not re-ask.
> Where older text further down this file disagrees, **this section wins**.

## 1 · Three groups, in this order
| Group | Pages, in order | How often |
|---|---|---|
| **1 Her file** | Patient details → Medical history → Ren → Supplements (rail: Medicines & supplements since 2026-11-20) → Blood tests (her reorder, 2026-10-18, swapping Medical history and Ren; Stress & sleep left this list 2026-10-13, see §3) | Set once, kept current |
| **2 Today's visit** | Today's visit (checklist home) → Cycle (if on) → Tongue → Pulse → Abdomen | Every visit |
| **3 Put together & do** | Fang Bing Ren → Timeline (fertility plans) → Treatment Care Plan → Treatment → Dispense | Decide, then treat |

- **Today's visit layout since 2026-10-23 (her 8 picks, mock `today-visit-mock-2026-10-23.html`, BUILD-NOTES "Today's visit:
  Ask · Look · Treat"):** the Journey card on top (plan phases, ▼ today, this phase's visit dots, next visit / next period /
  egg collection / formula / likely pattern / flagged history) replaces the one-line strip; a step bar that stays in view
  (Ask · Look · Treat, counts); **Ask** = the compass (its own progress line and "next:" chip are gone: one Next);
  **Look** = the cycle card (the Cycle page's sentence, Day 1 chip + finder, a 2-week slice of its calendar with the same
  day card, plan dates as tags) + Tongue / Pulse / Abdomen picture tiles (Skip in ⋯; Musculoskeletal a tile only for pain
  patients, otherwise "+ Pain"; "+ Ask her"), folding to one line when all done; **Treat** = Formula → Acupuncture →
  Dispense in one card (Dispense still opens the full prescription). The older description below is kept for the parts
  that did not change.
- **Calmer since 2026-10-27 (her "improve page, its too messy too many things i cant edit the ain coplaint the calendar
  looks to wide, i want it more minimal"; her 8 picks on `today-visit-calm-mock-2026-10-27.html` + "Yes, build it";
  BUILD-NOTES "Today's visit, calmer"):** the Journey card is ONE line (visit · phase, visit n of m, the phases as a small
  bar, then next visit / formula …; since 2026-10-29 each of those facts is a 32px door to its page, `.ph-tj-door`); the step bar is short (Ask 0/2 · Look 0/5 · Treat 0/3, the part to do now filled);
  the ASK / LOOK / TREAT headings are gone (kept only as the bar's scroll targets); on a **cycle plan**
  (`PH_TP_CYCLE_TEMPLATES`) the cycle is ONE line (Day 9 · Follicular, this week's cells with the same day card, Day 1,
  the finder, Cycle ›, ⋯), on any other plan a small **Cycle tile** beside Tongue · Pulse · Abdomen; **the cycle never
  hides** for a menstruating patient (her standing rule); the tiles are small rows with no drawings; the "Add when needed"
  words are gone; the pain tools (Pick areas · Close-ups · Surgeries · Pain intake) sit in a **⋯ at the end of the Came in
  for line** and their bar shows under the table only while one part is open; **Treat** is one line of three (Formula ·
  Acupuncture · Dispense, one button each) with Care Plan › at its end. The Compass draws its table + panel (Details) from
  the first paint at her 1220px window (`phCxCardHtml` measures `#presPanel` less the rail before the stage body exists;
  `phCxSettle` puts a wrong guess right once). Do not bring back the big Journey card, the two-week calendar on Today's
  visit, the picture tiles or the headings without her word.
- **Today's visit** is a checklist home: a one-line strip on top (last visit
  date · likely pattern · phase and visit number · flagged history), the
  **complaint compass** (each complaint scored every visit against its baseline, grouped by
  body area, with the pains from the pain map as rows and the Fang Bing Ren
  signs she has answered rated under their complaint, Energy as the fatigue
  complaint's own score; it replaced the Re-check on 2026-10-14 and still writes `rec.recheck`),
  the missing sex · birth date · phone line when something is missing, and one progress line, then
  Cycle / Tongue / Pulse / Abdomen as tiles with a ✓ when done today and last visit's finding beside
  today's. Each tile opens its own page. Pain / MSK patients also get a **Musculoskeletal** tile and page after Abdomen (2026-10-11,
  see "Musculoskeletal Assessments page" in BUILD-NOTES.md): the pain map + Pain intake moved onto it, so "Where it hurts" no longer sits on Today's visit for them.
- **Ask her is no page since 2026-11-18: its questions are lines on Fang Bing Ren (her "simplify ask her page to merge with fang bing ren - because it feeds into it", then "make it even more simplistic"; picks "One line per area", "One or two words", Key signs + all other signs out).** Fang Bing Ren's Bing and Ren sides (the funnel, the paragraph "Fang Bing Ren funnel" in My profile simplicity) each = ONE line per area: the complaint's areas, Ask her's areas (the basics and any answered open, the rest under "More areas"); each line = its name, "n of N", a Normal chip (every sign in it No) and short chips. A tap writes the same Fang Bing Ren answer the old page did (`rec.tri` + `rec.askHer`). "askher" links lead to Fang Bing Ren. Every "Ask her" in a rail or Exam order below is history.
- **The exam pages since 2026-11-18 (her synth22, 9 asks + 12 picks, mock `mocks/synth22-exam-pages-2026-11-18.html`; BUILD-NOTES
  "synth22 exam pages"):** the Plans row shows on the Care Plan page only (`presTpPlanTabsHtml`); no tab row above the exam pages (the
  rail is the way between them); the way back to a patient file is the sidebar's **Open patient** block (her 2026-11-26
  "remove the bottom button": no floating "‹ name" chip, and Esc no longer reopens a file); Tongue is ONE top row (her 2026-11-20 "improve view"; since her synth22
  2026-12-04 "i just want to see natural tongue today and last session, and sublingual", pick A: the chart · Natural · Today · Natural ·
  Last · Sublingual · Today, one size, shrinking together to stay one row; flash photos only in the Photo table and Photos), band 1 Photos
  with the Photo table and Findings trend doors in it, band 2 Findings with the tabs and picks full width; no Past photos strip or trend
  line; never back to two halves without her word); Pulse = 1 Qualities (Chart | Table in its band) · 2 Positions (the chart; its key, All normal and
  Erase in the band) · 3 Words, ONE small table (her synth22 2026-12-04, as mocked: Cun · Guan · Chi across, Right and Left down, each
  position's words from the chart, hers win, `p.desc`) with Rate & rhythm as its last row, and the visits table one column a position (no SHPD notes, From your guide, picture or Summary / Rate / Note tabs);
  Musculoskeletal's panel = Diagnosis · Signs · Plan (the method bar Acupuncture · Motor · Electro · Cupping · Gua sha · Moxa, a
  point's method on the point, `pts[i].m`); Similar cases ranks by the signs she shares with the case ("n shared", the shared signs
  as chips, the case's shared lines tinted); Ren's look rows and today's weight sit on Today's visit under the complaint, open on a
  first visit, one line after (the same answers as the Ren page, which stays for the full board). Never bring back a plans row,
  an exam tab row or the Pulse page's notes without her word.
- **The visit summary card tops every visit (her 2026-11-20 "build all three", after a clinic's copy-forward notes):** `phVsumHtml` on the
  Better / worse step, read on draw from where each fact lives (phase, weeks or CD, next IVF date, next visit; Medicines, Allergies,
  History, Last scan, Care team, Last visit). It is her word for a summary card on the visit; the one-line Journey band stays retired.
  On a computer it opens from the "Last <date>" words in the chart heading, not from a bar of its own (her 2026-11-29, mock A).
- **Musculoskeletal is one step at a time (her 2026-11-19 "i dont like the long scroll on this page. help redesign it", after "this is
  too small for me to click - make it larger in the context of the whole page"; 8 picks, all the recommended one):** the 5-step bar
  (Pain · Palpate · Diagnosis · Points · Re-test) is the page's tabs, one screen a step (`phMskStep`, the host's `data-mk-step`; a
  page opened afresh starts on the first step not done; "Next: <step> ›" at a step's foot, none on Re-test, where the page's own
  foot button goes on). Pain = the body as tall as the screen allows (`--mk-figh`) beside the pains as ONE table (Area · Side · How
  long · Base · Last once there are any · Today · After · ★ · ✕; `phMskPainTblHtml`); Palpate = the muscle pictures on ONE row with a
  Surface | Deep switch (`phMskDgLayer`) beside the chips of the pain she is on (`phMskPickHtml`; the area card's Palpate · Move ·
  Tests); Diagnosis = one line a pain (`phMskDxTblHtml`) beside Diagnosis + Signs; Points = the picker over Plan; Re-test = the
  pains table. The view buttons are one row under the body. Every part stays on the page, hidden by step, so every tap keeps its
  handler. Never bring back the long page (every card open, both muscle rows) without her word.
- **Pain split (her 2026-12-03 "move the pain page in the exam to merge with the complaints page ... the pain page in the exam will
  collect that information from the complaints page, and it will be where I will assess them and record the outcomes"; 4 answers):**
  Complaints = the patient's account (subjective): a pain is a row on the Pain side (Pain | Health switch, 2026-12-17), typed
  there (area, side, how long, today 0–10, the body map; "+ Pain" on the empty first-visit card). Exam › Pain = her assessment
  (objective): one read-only line of the account (small map, each pain, Complaints ›), then Palpate · Diagnosis · Points · Re-test.
  The Pain step is gone from the bar; Re-test stays as it is until she revisits it. A pain's diagnosis is typed on Exam only.
- **Ask her came first after Today's visit (her 2026-10-23 "i need this page to appear sooner. after todays visit"; retired 2026-11-18, line above):** the
  rail lists Ask her, Tongue, Pulse, Abdomen, Musculoskeletal; the Next chain is Today's visit → Ask her → Cycle → Tongue → ...
- **Edit where she sees it (her 2026-12-14 "i dont want to switch to another page"; this DROPS the old law that tongue, pulse and abdomen
  are entered only on their exam pages):** on Complaints, Tongue / Pulse / Abdomen (row, or chip when empty; the same chips on a phone) open a
  sheet over the page (`phQxOpen`): the tongue's chip rows, the two pulse hand charts with quality chips and All normal, the abdomen chart
  and chips; today's chart only, the same write doors; one Full page chip, × and Esc. Points are typed in the row (today's draft, never over
  another plan's), Formula "Same as last" makes the prescription without leaving (on a phone or a narrower card both sit above the exam
  chips, the formula one reading "Same formula"), + Symptom goes to the search box; + Medical history opens its page (Enter in the search box files a
  complaint).
- **Tongue, Pulse, Abdomen and Cycle are each their own page** (her pick,
  reversing the earlier one-card fold). Cycle has ONE home: its own page,
  reached from its Today's visit tile. No second Cycle tab. On HER own record
  (My profile) that one page sits in her Body group instead (One Me, 2026-10-26), and her
  Tongue, Pulse and Abdomen pages beside it (her 2026-11-03 "tongue and pulse tab?" + "Add Abdomen too"; no Care Plan needed).
- **The Review step is retired** — folded into Today's visit (strip + pain
  map + pain intake). Nothing lost, only repeats removed.
- **The patient rail since 2026-11-21 (her "the system looks so complicated. can you make it more simple and easy to navigate and organise? less
  tabs, things in one place", the mock `lcm_simpler_navigation_direction_mock`, every pick the recommended one; memory
  project_lcm_simpler_navigation_2026_11_21, stage 1 of 4; BUILD-NOTES "Simpler navigation, stage 1"):** a patient's rail is **4 numbered
  steps and File ›**: 1 Came in for (a return visit: Better / worse) · 2 Exam · 3 Diagnosis · 4 Treat, then **File ›** (no number) at the foot
  (at the TOP on a first visit and while sex or consent is missing, with the Start-here lock as today). **A step is ONE page.** Steps 2-4 and File
  carry a **joined bar of their parts** at the top of the page (`#presPartBar`, the app's wrapping joined bar `.ph-tng2-seg.wrap`, 32px chips,
  THE LOOK) and show the picked part's own page below it (every page body is unchanged). The parts: **Exam** = the kind's Exam order
  (`PH_VK_ORDER`: Tongue · Pulse · Abdomen · Cycle if tracked · IVF (IVF history, under Cycle, a sometimes page; her 2026-12-04 "i also prefer ivf in the exam dropdown") · Pain (Musculoskeletal) · Tests (Tests & scans) · History (Medical history) · Photos
  for internal disease), a sometimes page lighter (`.quiet`, `phVkQuiet`) and never counted, a ✓ on a part done; **Diagnosis** = Fang Bing Ren ·
  Similar cases · Diagnosis; **Treat** = Acupuncture · Herbs · Care Plan · Timeline (a fertility / pregnancy plan only) · Copy for
  Cliniko; **Communications** (her 2026-12-17 "summary ... should have its own communications step with communications messages tab too") = Summary ·
  Messages, after Treat, "Comms" on the phone bar and the side bar's boxes; **File** = two joined bars on one row, her file (Details · Consent (2026-12-04, never locked) · Medical history only when the kind's Exam does not list it · Ren · Usual ·
  Medicines · Checklist; IVF history left for Exam 2026-12-04) and the records (Log · Diet · Photos · Appointments · Visits · Notes · Progress; Visits is ONE page, By date · Compare · By complaint, her 2026-12-17). **A step
  opens on its first part not done** (never a quiet part, never the Care Plan or Timeline); **a part she picks stays picked for the open visit**
  (`presNavPick`, cleared by `presOpenScript`). The gold "next up" dot sits on the part's chip while its step is open, on the step's row while not.
  **Every id and old link keeps working**: `data-flow-go="pulse"` / `data-flow-prof="bloods"` / `data-pres-stage="dispense"` open the host step with
  that part picked (a part chip carries the SAME data-* attribute its old rail row did, so the click handlers, `presVisitNext`, the Next → buttons,
  the profile search `phPs*`, the head's "/ Page" and the phone's ‹ › all read it unchanged). The model is `presNavBuild` (it only
  regroups `presFlowSteps`' answer; `presFlowSteps` itself is unchanged). A **jump search** (`#presJs`, 32px, under the name) lists the parts of THIS
  patient by name or word (pulse · goals · tongue · herbs), A–Z, one tap opens that step + part, Esc clears; the content search in the head (phPs*)
  stays. The Fang Bing Ren page's own three-way switch hides (`.ph-fbr-switch`): the Diagnosis bar says the same. Her own record uses the SAME rail rows, bar, jump search and Next dot (stage 3, her 2026-11-21 pick 3): **four places, ONE page each** (`presNavBuildMe`):
  **My day** (Week · Meals · Fitness · Habits & routines · My valley; Me opens on Week, her 2026-11-23, over her 2026-11-03 Meals pick) · **Check myself** (Cycle · Tongue · Pulse · Abdomen · Fang Bing Ren · Diagnosis · Herbs;
  Tongue / Pulse / Abdomen tick when charted today; Next walks Abdomen → Fang Bing Ren → Diagnosis → Herbs) · **Life** (Work · Money · Home · People · Team (her colleagues, one list with Settings > Other practitioners; her 2026-11-27 pick "both": name badges + week table) · Boundaries · Review · Code · Numbers & Stars · a
  trip each; Money, Code and a trip she has not used are quiet chips, never a "More" row) · **My file** (Details · Medical history · Ren · Log · Tests · Medicines · Photos ·
  Messages · Appointments · IVF history). Rail rows are icon rows with no number (they are places, not a sequence); the old "Treat myself" 1-2-3 walk, the group
  captions and the fold rows are gone. Same pages, same ids, same old links. Never put a page in two places; never add a step without her word.
- **Timeline** (her picks 2026-10-13 and 2026-10-16): a part of Treat (after Care Plan), and in the Next walk, only on a Pregnancy / Natural fertility / IVF plan; no rail row, no "⋯ More" row for a patient.
- Other pages (Photos, Appointments, Messages, IVF history, Log, Checklist)
  are unchanged and sit outside this law. (Visit checks and the plan's
  Treatment log tab went on 2026-10-29: the Treatment tab's visits table is
  the one visit record, her pick.)
- **The complaints live on Today's visit only (her 2026-10-18 pick).** There
  the complaint compass (`phCxCardHtml`) is their card; a patient with no
  chief complaint on file gets the plain Came in for card instead. Patient
  details (hero + 3 cards) has no complaint card. A patient with no plan yet
  opens on Today's visit too (the no-plan gate went 2026-11-17, see §2).

## 2 · The order of a visit
**First visit (her pick "Examine first"):** 1 Patient details → 2 Medical
history → 3 Ren → 4 Supplements → 5 Blood tests (if she brought any) → 6
Cycle (if on) → 7 Tongue · Pulse · Abdomen (and Ask her, which now holds the
sleep and mood questions) → 8 **Fang Bing Ren** (now has data to read) →
(Timeline, on a fertility plan) → 9
**Treatment Care Plan** → 10 Treatment → 11 Dispense. (Stress & sleep was
step 4 until 2026-10-13; Medical history and Ren swapped 2026-10-18.)
**Return visit:** Her-file pages show "✓ on file" and are skipped, except
Supplements (confirm) and Blood tests (if new). Then: the complaint compass →
Cycle (if on) → Tongue · Pulse · Abdomen → Fang Bing Ren as **one line: what
shifted** → (Timeline, on a fertility plan) →
Treatment Care Plan as **one line: phase, session** → Treatment → Dispense.
**The chief complaint is picked from Fang Bing Ren, then given its nuance (her 2026-11-19 "i need the chief complaint to be picked from
fang bing ren, then i want to be able to add more nuance e.g. insomnia acute 1 week, insomnia chronic 10 years, MOTNI and light sleep";
her 4 picks, all the recommended one; BUILD-NOTES "Chief complaint: pick from Fang Bing Ren, then the nuance"):** in both Came in for
boxes the Bing signs come FIRST, the plainest (shortest) leading, and Enter picks the top one; **"+ Add "x" as typed"** is the quiet
LAST row. A picked chief complaint shows Fang Bing Ren's words, fixed (no Name box while `complaint.mainFbrKey` still matches its words).
The nuance is ONE free line per complaint, **More info** (`complaint.note`, `secondary[].note`; the cursor lands in it after a pick or
an add): never a second structured field for it. **Acute / Chronic is worked out from How long, never typed, never stored** (`phCcAc`:
under 3 months = Acute, 3 months or more = Chronic; `phCcRelAc` = "Chronic · 10 yr"). Every complaint row shows the nuance after its
name and Acute / Chronic · how long beside it (a phone: the nuance on its own line, whole, never cut to "..."). On a computer a
complaint's NAME opens its details under its row (`phCxEd`, `phCxEdRowHtml`: Name · More info · How long · ★ Main · Remove; a second
tap closes), because the side panel stays off on the simple visit. The first table, the details strip and the phone drawer keep THE
LOOK (32px boxes and chips, 6px corners).
**More info picks up Bing signs (her 2026-11-19 "the more info should be able to pickup bing signs"):** every More info box (the
first table's chief complaint and other complaints, a complaint's details on the visit card and phone drawer) lists the Bing signs
the words being typed match (the words after the last comma, "and" or "with"; both of two typed words, or two of three, must be in the
sign, so a loose word lists nothing), the complaint's own kind of sign first; Enter takes the top one, `Keep "x" as typed` is the quiet last row,
Esc or a tap away keeps her words. A pick ticks the sign Yes on Fang Bing Ren (`phCcSignYes`) and writes Fang Bing Ren's words in
place of the typed ones (no subject when it is the complaint's own), the cursor waiting after ", ". One write door for More info:
`phCcNiSave`. The list sits in the open visit page's fixed layer (#presPanel), never inside a card that clips. "MOTNI" reads as
"wakes in the night" everywhere words are read (`phSynPhrases`).
**Came in for is always a step, and its lists are BING only (her 2026-11-19 "where do i find her chief complaint and symptoms page",
"this is critical in the workflow", "the came in for row only uses treatment plan options. this should be only for bing"; BUILD-NOTES
"Came in for: a first-visit step, Bing-only lists"):** step 1 of every visit is the Came in for page: "Better / worse" on a return visit,
**"Came in for"** on a first visit (ticked once a chief complaint is on file; Next up while there is none). Never hide the page that
holds the chief complaint. Both Came in for boxes ("What brought her in?" and "+ Add") list **Bing signs only** (`phCcSecSignOptions`:
`PH_BING_SIGNS`, the best-scoring matches, no tongue or pulse finding): never a Care Plan type, never a Ren sign, nothing while the box
is empty; the signs come first and her own words are the quiet last row (the paragraph above). A picked sign is ticked Yes on Fang Bing Ren (`phCcSignYes`) and the chief complaint remembers
it (`complaint.mainFbrKey`, read only while the words are still that sign's). The Care Plan type is read from her words, changed on the
row's pill or in the Care Plan.
**Came in for in three parts (her 2026-11-19 "i cant see clearly whats main complaint and whats additional symptoms"; her 8 picks, all
the recommended one; memory project_lcm_came_in_for_three_parts_2026_11_19; BUILD-NOTES "Came in for in three parts"):** the table is
MAIN COMPLAINT (every starred complaint, her order, large on a soft tint of its area's colour, the area and how long under it, no Main
tag) · ALSO CAME IN FOR · n (her other complaints, her order, an area dot before each; "Complaints · n" when none is starred) · SIGNS TO
CHECK · n (by area under small grey area names, the areas in her complaints' order; a sign on the bar first; no SIGN tag; the subject small
and grey, the words with capitals; "+ n more signs" at its end, the caps as before). Gone · Better · Same · Worse is named over the signs
only (a wide card, from the next visit on). The asked order and the panel's Next follow the parts (`phCxModel` M.parts, `phCxPartsHtml`).
An area's "Same as last time" takes that area's signs only (`data-cx-rest="<area>|sx"`). The same three parts on a phone. Never mix her
complaints and the signs in one list again without her word.
**A complaint's symptoms sit under it (her 2026-11-21 "group some symptoms together e.g. bloating is the main complaint but secondary
incldues gas constipation"; her 8 picks; memory project_lcm_complaint_symptom_groups_2026_11_21; BUILD-NOTES "Symptom groups"):** each
complaint (Main and Also came in for alike) has its own symptoms as rows under it, a small grey elbow before each, the name, its How long (her synth22
2026-11-21) and, from the next visit on, Gone · Better · Same · Worse (no More info, no note); "+ Sx" (on a computer on the complaint's own row, a round + on a narrower window; a phone under the group) searches Fang Bing Ren
signs (one tap ticks the sign Yes and puts it there). A sign belongs to one complaint: the one she chose (`rec.ccTrack.sxGrp[signKey]` =
the complaint's row key, "-" = back to Signs to check), else the one it was added under or whose words it shares, else the FIRST
complaint of its body area (pre-filled, her pick 4; never a sign on the bar). Signs to check keeps the rest. To move one: a computer taps
the sign's name ("Goes with" chips under it); a phone taps its name (the drawer's "Goes with") or its ▾ (Under … / Back to Signs to
check), or taps its Priority button › "Sx of" (below). Grouped symptoms are never behind "+ n more". Copy for Cliniko and the visit summary add ", with Bowels (Constipation, Excessive
Flatulence) and Appetite (Poor)" to the complaint (one heading once). Never one score for a group (her pick 1: each tracks its own).
**How long, goals, Ren and the Fang Bing Ren mark on Came in for (her synth22 batch 2026-11-21, picks 4-7 of mock B, all the
recommended one; memory project_lcm_synth22_batch_2026_11_21; BUILD-NOTES "Came in for: how long, goals, Ren"):** a symptom under a
complaint has its own How long: the sign's own since date (`rec.tri.since`, the one the Acupuncture page and Fang Bing Ren read), shown
once she typed one (here: `rec.ccTrack.sxSinceSet[signKey]`; there: a date before the first visit); empty = a dashed "+ how long" chip
(a "+" alone on a narrower window) in the How long column that opens the symptom's details at How long (`phCxSxSince`, `phCxSxSinceWrite`). **Every row can carry a Goal**
(main, other complaints, pains, symptoms): a word, a % better range, a time in weeks or months, set on the row's details line (Goal ·
% better · In, before ★ Main / Goes with) and shown as ONE pale line under the row ("◎ Happiness · 30–50% better · in 1 month"); later
visits read "by 21 Dec · 2 wk left" (or "due today" / "was due …") and, on a scored complaint, "now 38% better ✓" (✓ when inside the
range). Stored `complaint.mainGoalTo` / `secondary[].goalTo` / a pain's `goalTo` / `ccTrack.sxGoal[signKey]` = { w, lo, hi, n, u, at }
(`at` = the day set; a new time restarts it); one write door `phCxGoalToWrite`. The older text Goal (`mainGoal`, `goal`, the Care
Plan's) is untouched. `phCcGoalLines(rec)` gives each goal as one line ("Happiness: 30–50% better by 21 Dec") for Copy for Cliniko
("Goals: …") and Summary for her. **Ren reads Came in for:** a Ren page sign (Energy, Build, Face, Skin, Lips, Eyes, Muscles) whose Bing
twin is a complaint's sign or a symptom she put under a complaint reads Yes on its Ren page, derived on read in `phTriEffectiveRaw`
(`phCxRenFromCc`), never stored, never over her own Ren answer (hover "From Came in for"). A Ren page pick shows under the complaint of
its subject by the existing grouping, marked "Ren". **The mark (her pick "See the ticks"; it overrides THE LOOK's "no source tag 'FBR'"
for this one place, her newer word):** a row ticked on Fang Bing Ren carries a small "FBR" (a Bing sign) or "Ren" (a Ren page sign)
tag, the app's Sign tag look, inside the name (`phCxFbmHtml`); a tap goes there (`phCxFbrJump`): a Ren page's step on a first visit,
else Fang Bing Ren Looking at the row's complaint, the sign's chip lit where it shows. **Shorter rows (her pick "Shorter rows" only):**
the Came in for table's complaint rows 37px, symptom rows 34px, no row of its own for "+ symptom" (since 2026-11-29, mock A); a long name still wraps whole,
never cut. Never bring the 44px rows back, cut a symptom's name to "…", or make a goal a separate proposal row, without her word.
**A complaint's details open under its row, a pain's with its body drawing (her 2026-11-19 "how do i add details to the chief complaint
or any complaints? ... where you add the visual pain diagram" + "keep it simple and simplified"; her pick B of three mocks
`shots/came-in-for-mock-*-2026-11-19.png`; memory project_lcm_came_in_for_details_body_2026_11_19; BUILD-NOTES "Came in for: details
under the row"):** on a wide card every complaint (the Main, her typed ones, every pain; not Energy, not a sign on the bar) has a 32px
round ▾ by its name; it (or the name) opens ONE line of details under the row, the label over each box: a pain = Side · How
long · More info (the pain's own detail words) · ★ Main · Remove, with the Musculoskeletal page's front + back before it (this pain full
colour, the others faint; a tap on the body adds a pain there); a typed complaint = Name (not when it is Fang Bing Ren's words) · More
info · How long · ★ Main · Remove. Nothing open = just the list. The slider sits beside the name (the name column 320px at most) and
Progress is a column a visit (names 200px, 72px a visit, capitals), never the card's full width. Never move the body drawing back
behind a menu, or spread these over the card's width, without her word.
**Came in for on a computer is ONE table, Galcott's page her model (her 2026-11-19 "i like the galcot functionality where i can see
where i need to input data nad the essentials are show and the table format is very easy to see", pick A of
`mocks/better-worse-table-mock-2026-11-19.html`; then "audit so theres not too many different fonts - keep it simple" and "audit the
chips as well to keep it consistent with the app code"; memory project_lcm_better_worse_galcott_2026_11_19):** one header band (the
column names in capitals on the pale tint): Priority · Complaint · How long · Today · Change · More info since 2026-12-05 (First and Last are a quiet "7 → 5" in Today or its hover, never columns; a first visit:
Priority · Complaint · How long · Today · More info). Main complaint / Also came in for / Signs to check / Tests and scans are bands; Energy is a row (am · pm · ev, three boxes).
Where she types is a white 32px box on a shaded row (an empty score box has the colour's line): Today's score (Enter = the next box),
More info; Change is worked out from Last (a dot and Better / Same / Worse with the move, never typed); a sign is the app's joined bar
Gone · Better · Same · Worse, written G · Better · Same · W on every row since 2026-12-05 (a row picked Gone fades; on a return visit a "Days" chip beside it opens M T W T F S S under the row, her 2026-12-15); beside the rating a closed How often box; no "Same as last time", no + on a row (BUILD-NOTES "Complaints table: fewer buttons ..."). The ▾ by a name opens its details under the row. Two text sizes only (13, the capitals 10.5), weights
400 / 600 / 700; every box, chip and circle the app's own (32px, 6px corners, `.ph-tng2-seg` for the bar). No slider, no Progress
table, no ⋯ on a row in it; the chart opens from ⋯ › Chart only. A phone keeps its own list. Never bring the sliders or a second
type size back into it without her word.
**It reads as a clinical chart (her 2026-11-29, mock A of two; "moc k this page in a more clinical display"; BUILD-NOTES "Better / worse =
a clinical chart"):** ruled rows and columns joined to the chart heading as one sheet; the Today column tinted; an empty cell stays
blank (no dash, no placeholder); Change reads "Better 2" / "Worse 2" (the word says which way). Never put the dashes, a "+ Sx" row on
the wide table or the separate summary bar back without her word.
**Priority on every row, Sx, Tests and scans (her synth22 batch 2026-11-29 "how i mark the main complaint? how do i move symptoms o
group with main complaint?", "i dont need pulse summary here or those points below, they are not relevant", her "go"; then
2026-11-30 "replace word symptom with something shorter"; BUILD-NOTES "Priority on every row"):**
- Every complaint and sign row has ONE **Priority** button (the table's first column, in place of the # numbers; under a complaint's
  name on a phone): ★ Main, 2nd, 3rd … or Sx. Its menu: "Complaint" (★ Main, then the places) and "Sx of" (the other complaints).
  One Main always stays; more than one is allowed. The order is also the order in Copy for Cliniko and the visit summary. No drag
  handle and no Move up / Move down.
- A complaint put under another is its Sx: it sits under it with the elbow and **keeps its own 0–10 score and goal**
  (`rec.ccTrack.under`).
- The word on screen for a symptom is **"Sx"** ("+ Sx", "Sx of", "Add Sx to …").
- **Tongue, pulse and abdomen are rows or chips on this page** (her 2026-12-14; the line that said they are not is retired): a tap opens the quick sheet. Blood results, scans and
  musculoskeletal tests are the last band, **Tests and scans** (a row opens its page). Red flags stay.
- **A return visit shows no Ren line here** (a first visit keeps its Ren steps, Weight among them); **From last visit sits on Treat**.
- A tap on an answer in the search list keeps the list open, where she had it.
**The search line (her synth22 batch 2026-11-29 "i want it to add complaints from medical dictionary database and all objective
medical complaints", "i type in cancer and tehre are options to select cancer for patient or family history etc", her "yes,
download"; 2026-11-30 "link wikipedia so i cna use it to search conditions and diseases"; mock
`mocks/mock-came-in-for-history-2026-11-29.html`; BUILD-NOTES "The search line"):**
- The Came in for box reads **"Search complaints, signs, history and allergies"**. Its list is one table, **Match · Now · Usually ·
  Add to**: Fang Bing Ren signs (Now and Usually Yes · No; Add to Complaint), then history, allergy, surgery, blood and scan words
  and disease names. Add to: a condition = Complaint · Patient · Family; an allergen = Complaint · Allergy; a surgery = Complaint ·
  Surgery; a blood test = Blood result; a scan = Scan; her own words ("+ Add "x" as typed", only when no word matches exactly) =
  Complaint · Patient · Family · Watch.
- A picked chip opens its own line: when (Current · Past) and Year; who (Mother … Child); a surgery's year; a result. **When and who
  are the first words of that history note** ("Past · 2019; her words", "Mother; her words"), never a second field.
- **A pick never closes the list:** Done, Esc or a tap away does. The foot is "n picked", Wikipedia, Done.
- What the line added today shows under the table: **Medical history · added today**, and in **Tests and scans**, each with ×. **A ×
  or a second tap takes back only what the line added; an answer already on file is never cleared from here.**
- Every pick writes where the fact already lives (complaints, `rec.history` / `historyOther`, `rec.surgeries`, `rec.bloods`,
  `rec.scans`); a condition added to Patient or Family ends "Allergies only" / "Not needed".
- Disease names are `dx-names.json` (Mondo Disease Ontology, CC BY 4.0, trimmed and respelled by `.github/scripts/make-dx-names.pl`),
  fetched at the first search, listed in the sw.js SHELL so it works offline, credited at the foot of Settings. Her own words
  (`PH_DX_*`) come before them. Nothing is listed until she types (NO SUGGESTIONS).
- **Wiki** beside a condition, surgery or test and **Wikipedia** at the foot open Wikipedia's search in a new tab: only the words
  shown go, nothing of the patient.
**Medical history reads as a chart band (her synth22 "continue making medical chart theme design to all pages", round 3 of 3; BUILD-NOTES
"Medical history: a chart band"):** on the Exam step each question group is a numbered chart band (since her synth22 2026-12-04
"Bands, 4 a row": pale paper, soft-ink capitals, the number counting on through Surgeries, + Other and ✓ All in the band;
`.ph-pres-panel .ph-hx-group` / `.ph-hx-group-h`), its answers four a row and ruled (two on a phone), a Yes spanning two cells with its
note inline, a group of one question on one line with its name -- not the older sentence-case card head; the "Other condition" remove button is 32px like every other icon-only circle. The other card heads in this
panel (Supplements, Blood tests, Patient details, IVF history, Fang Bing Ren sidebar) still read the older way: carrying the chart
theme to them is later work, her word first.
**Since 2026-12-13 (her approved mock "one table", first visit) a first visit OPENS on the Complaints table; the steps below are the folded Ren line under it, one tap. The steps themselves are unchanged.**
**Today's visit is a steps table where the Ren card was open (her 2026-11-19 "this looks poorly designed. soo wide, no visual
workflow / i prefer table formats", pick B of `mocks/first-visit-table-mock-2026-11-19.html`; then "move the energy to the ren section
and merge it with the fang bing ren energy filtering diagnostics"; memory project_lcm_first_visit_tables_2026_11_19; BUILD-NOTES
"Today's visit steps table"):** **two columns, the page's full width (her 2026-11-19 "mock 2 column layout, audit the style color size to make it simple and has
good workflow", "Yes, build it"):** the steps down the left as one 240px list (number or ✓, name, answer), the step she is on beside it
(its title 18px), None / Next · (next step) moving down, no progress dashes (the list's ✓ is the progress); the steps are 1 Came in for
(Came in for's own box or table IS this step's page, flat, its own label hidden, empty or full; never above the card, never on another
step; its ✓ and answer show the moment a complaint saves), then REN: Energy (the day's
am · pm · ev 1-10 numbers over Fang Bing Ren's Energy signs, Good · Low · Listless · Weak after illness · Low, sunken pulse; the numbers
tick Low at 5 or under, Good at 8 or over, as before), Build, Face, Skin, Lips, Eyes, Muscles, then Weight. Energy is Ren's first row
everywhere (the Ren page's tabs too); while the steps table shows, the Came in for table has no Energy row of its own. A phone shows
the step first, the list under it. Folded by her tap on a first visit it is the one Ren line; a return visit shows neither (her
2026-11-29 "they are not relevant"). Never bring back the full-width Energy line or the tabs-only Ren card without her word.
**Her three patients: Herbs · Acu · musculoskeletal · Acu · internal disease (her 2026-11-18 three workflows, "sometimes i will suggest
herbs"; her 8 picks, all the recommended one; memory project_lcm_three_patient_types_2026_11_18; BUILD-NOTES "Her three patients"):**
the kind is READ, never stored (`phVisitKind`): a herbs-only booking (`phApptHerbsOnly`) = Herbs; any other booking, or none =
acupuncture, musculoskeletal when the booking says MUSCULOSKELETAL / MSK or `phMskApplies`, else internal disease. Her tap on the chip
under the name (`.g-vk`, `phVkChipHtml`) wins (`rec.visitKind`) until "Read from the booking". Each kind's Exam order is `PH_VK_ORDER`
(Herbs: Medical history · Cycle · IVF · Tongue · Pulse · Abdomen · Musculoskeletal · Tests & scans; musculoskeletal: Musculoskeletal ·
Cycle · IVF · history · tongue · pulse · abdomen · Tests & scans; internal disease: Cycle · IVF · history · tongue · pulse · abdomen ·
musculoskeletal · Photos · Tests & scans; Ask her went into Fang Bing Ren 2026-11-18, IVF came under Cycle 2026-12-04, and Photos moved to
just before Tests & scans on her 2026-12-04 "move photos page to before test"). A page done only SOMETIMES (`phVkQuiet`: an acupuncture patient's history, tongue,
pulse, abdomen, and Musculoskeletal for internal disease; a herbs patient's Musculoskeletal unless a pain patient) is lighter (`.quiet`),
never counted (`phVkParts` for n of m, the Exam ✓, the Next-up walk, the Dispense note) and never Next (`phVkNextOf`). Medical history and Tests & scans (Photos too for internal disease) are Exam PARTS (grp "exam" in `presAssessSections`; the chips History · Tests · Photos in the Exam bar), out of File's bars; when the kind's Exam does not list Medical history it sits in File. Fang Bing
Ren lists Similar cases · Diagnosis; **Summary for her** (`phVsPageHtml`) is the Communications step's first part, after Treat (2026-12-17). Acupuncture patients' Treat bar starts with **Acupuncture**; a herbs patient has none (Fang Bing Ren → Herbs in the walk; the visits table is the part "Progress" in File's records bar). An acupuncture patient's Herbs is a **"+ Herbs"** part (Next stops after Acupuncture) until a formula is started (`phVkHasFormula`), then the part Herbs on every later visit. Never make a page
the same for all three kinds without her word; never count a sometimes page.
**Summary for her is a letter, not a form (her synth22 batch 2026-11-21, pick 10, mock F):** each part (What you came in for · What I
found · What it means · The plan) reads as its capitals label and its lines in plain words as table rows (bullets until 2026-12-10), no grey box; a tap on a part opens it as
ONE box in place that grows with its lines (never scrolls inside) and closes back to the lines when she leaves it (her words saved for
that day, `rec.visitSum`, ↺ Fill again as before); an empty part is its label + "＋ Add". Complaints read with capitals (`phSymCase`) and
how long in words ("Periods: Irregular, Perimenopausal · 3 years", their symptoms' ", with ..."). The pulse is in the patient's words, only
the positions that are not plain normal ("Pulse: blocked at the right bladder / kidney position; weak at the left adrenal / reproductive
position", then "Other pulse positions normal"; `phVsPulseWords`, its own reader: a box of Normal, or a position's own normal quality at
its normal box, neither floating nor deep, is plain normal). The plan adds each Came in for goal (`phCcGoalLines`). The printed page,
Copy and Email read the same lines (Email as bullets). **In tables, with today's exam pictures (her 2026-12-10 "include tongue photos and
abdominal and pulse findings in this page", "try to organise info in table format", "tesselate better e.g. abdomen next to tongue
photos"; mock C2, "Yes, build it"):** Came in for = the complaint, how long under it | its symptoms; What I found and The plan = label |
words ("Review on …" = Review | the date, a plan line with no label = Treatment); What it means = one column. Today's Tongue, Abdomen and
Pulse are cells that fit together, each its picture beside its words: today's tongue photos (the newest of each shot, natural light
first), the abdomen chart, the pulse chart without its column words; Tongue | Abdomen side by side, Pulse across; one cell a row when the
letter is narrower than the pair (the phone, half width). Print draws the same tables and pictures; Email stays words (a mail link carries
no picture). Never bring the four grey boxes or the chart words ("R Upper Respiratory Tract, LI (Qi):
Normal") back to the patient's letter without her word.
**A Care Plan is an OPTION, never a step (her 2026-11-18 "i need to remove the requirement for a patient to have a treatment plan",
"it needs to be an option", "the highest priority is the fang bing ren tongue pulse abdomen etc"; her 8 picks, all the recommended
one; memory project_lcm_care_plan_optional_2026_11_18):** the visit is Came in for · Exam · Diagnosis · Treat, numbered; the Care Plan is one PART of Treat, never a step: the chip "+ Care Plan" until she starts one (it opens the builder at once), then "Care Plan", with Timeline after it on a fertility / pregnancy plan. **Next never goes to the Care Plan or its Timeline** (Diagnosis
→ Treatment), with or without a plan; `presVisitNext` walks the exam, Fang Bing Ren and Treatment for a patient with no plan too, and
Fang Bing Ren + Diagnosis are in the walk on return visits too (her "yes" the same day). Her two
doors to start one: the + Care Plan chip (the builder at once, no "Fang Bing Ren first") and the end of Diagnosis (`phTpFbrStartHtml`,
headed "Treatment Care Plan", never "Next"). No "No plan yet" anywhere: Appointments' list shows her Came in for words, Patient details
shows no plan line until one exists. Today's visit's "Care Plan ›" only with a plan. Never add a plan gate, nudge or numbered plan step.
This overrides the lines below where they say Care Plan step / "Fang Bing Ren first ›" / Next → Care Plan.
**One-month rhythm, not Care Plans (her 2026-12-03 "help me not have this care plan switched on and work with the pattern that I'm
currently working at", "At the 1 month mark, I want a review to see what their progress has been like, and I will make a new plan
then"; mock "One-month rhythm", her 14 picks, "Yes, build it"; memory project_lcm_month_rhythm_no_care_plan_2026_12_03):** she treats
in one-month blocks. Month 1 starts at the first visit (a patient first seen before 4 Dec 2026: the first visit from then,
`PH_MONTH_FROM`). Step headings carry no Month or Visit box (her 2026-12-15);
gold "Review" only when due. The review is due at the 4-week visit (from day 25, `PH_MONTH_DUE`): a gold ★ Review tab above Complaints (no
number; it opens Treat) and the month review on top of Treat (`phMonthSumHtml`, a ruled section under a pale gold band): each
complaint's score at the month's start → today → change, READ from Complaints (her note: "complaints page is the first page i use ...
thats where the response is recorded"; so Treat never asks Response again: the logged visit takes Complaints' answer,
`phCxOutcomeToday`), the visits, the formulas dispensed, tongue + pulse first → latest; then Continue · New plan · Finish
(`rec.monthReviews` { on, n, start, pick, at }, Undo). Continue or New plan: the next visit starts month n+1; Finish: the next visit
starts month 1. New plan opens the builder; the plan shows and the months go on. Appointments: a gold Review tag on the booking from
the 4-week visit on (`phTp4RvApptId`; a plan's own review stays the teal "Care Plan review"). Treat with no plan ends with a Next visit
row a week on (copy for Cliniko, Other day; "✓ booked" when one is). **Old plans are hidden, never deleted:** a plan made before 4 Dec
2026 that is not a fertility plan (`phTpHiddenPlan`; `plan.hidden` true / false is her word on one plan and wins) is read by nothing
(`phTpPlans`, `phTpFindPlan`); File › Details lists them under "Earlier plans", a tap shows one again (Undo hides it). A letter's quiet
"Treatment record" plan is made hidden. **The "+ Care Plan" door** (the Treat chip and the end of Diagnosis) shows only for a patient
with a plan, a fertility patient (`phFertPt`: a fertility plan running, IVF on, or fertility the main complaint), or after New plan at
today's review (`phTpDoorOn`). **Fertility patients keep their plan + Timeline as before, with no month rhythm.** Her own record has
none. Never add a plan gate, nudge or numbered plan step; never bring an old plan back unasked.
**The Treat step records the Diagnosis and the therapies, a Care Plan or not (her synth22 2026-11-24 "for acupuncture i look for diagnosis and a way to record my treatment therapies acu cupping etc" + "allow me to select the suggestions instead of prefil"; picks (a) and (c); BUILD-NOTES "Treat step"):** the Diagnosis box on the Treatment strip (and above the visit table when there is no plan) is EMPTY until she picks or types: it shows only her own words (`phVisitDxHers`, `rec.dxHers`; an open plan's field is kept in step by the one door `phVisitDxWrite`), never the patterns' words, and its list (`phDxmGroups`) leads with the signs ticked for him by body area ("Ticked · Chest & breathing", `phFbrTickRows`), then the body-area terms and TCM patterns; a pick adds to the words already there ("a; b"). Summary for her and Copy for Cliniko read the same words. Therapies are recorded every visit, a plan or not: A–Z chips Acupuncture · Cupping · Electro Stimulation · Gua Sha · Hua Tuo Jia Ji · Moxa · Press tags · Tui Na (`PH_TP_THERAPIES`), one note line under each ticked one (Left / Right only when text is already there), saved on the visit (`session.treatmentTherapies`). Never fill the Diagnosis box in for her again, and never gate the therapies on a plan, without her word.
**Condition first, the plan after Fang Bing Ren (her 2026-11-17 word, 8 picks
all A; it replaced the no-plan gate, decision 3 of 2026-09-11):** "i dont want
picking condition to be picking a treatment plan. i want treatment plan to be
only after picking condition and collecting fang bing ren history". **No gate:**
a patient with no plan opens on Today's visit like everyone with sex + consent in
(new or returning; Start here stays the one lock), Came in for on top. Every
visit page, Fang Bing Ren and Treatment work with no plan
(`presTpMainSections(name, null)`); Treatment logs with none, and starting the
plan files today's visit as its visit 1 (`phTpFileTodayVisits`). **ONE builder,
two doors:** `phTpDoorStartHtml` (the course from the condition, `phTpCourseFor`:
of the family's courses, the one whose words match hers, else its general one,
else its first, a man's Fertility = Men's fertility; How long from Came in for;
the Diagnosis Fang Bing Ren reads, shown before it starts; a joined **Course ▾**
listing every course at once, "Blank plan" when none fits) sits at the end of
Fang Bing Ren once a pattern is agreed (`phTpFbrStartHtml`, inside
`#presPatHost`) and on the Care Plan step (`phTpNoPlanCareHtml`: before Fang
Bing Ren is agreed, "Fang Bing Ren first ›" with a small "Start anyway").
Starting lands on the filled plan. IVF and Pregnancy still ask their questions
first. **A second condition, the same rule:** a Main ★ row in Came in for whose
plan type no running plan covers gets its own door there (`phTpOpenConcerns`;
also at the top of "+ New", which keeps the course cards). **Appointments never
pick a plan:** a booking with no plan shows Came in for, her words, on the card
(`phApptCcHtml`, saved by `phCcSetWords`, the file's own writer). **Never make
her choose the case first (her 2026-11-02 picks):** Came in for keeps HER words
(top row `+ "her words"`, types under it); the type is read from her words or
left empty; the pill never says plan ("Pain ▾", "Type ▾" when empty).
**Why:** Fang Bing Ren READS tongue, pulse, abdomen. It must come after
them. (The Oct 10 tab order put it before, so it opened empty on a first
visit. That is fixed by this law.)

**The Care Plan opens on its four parts (her synth22 2026-11-21: "care plans most important aspects: show patient complaint and goals /
show treatment selections / treatment duration nad frequency" + "and review date", "care plan needs to use the profiles collected info to
prefill"; her picks, all the recommended one; memory project_lcm_synth22_careplan_2026_11_21):** one white card under the band
(`phTp4Html`), a capitals label left of each part (over it on a phone): **1 Complaints & goals**, the Came in for rows read live (the main
first, how long, the latest score, its ◎ goal; three rows then "+ n"; a tap opens that row's details on Came in for, where the goal is set:
never a second goal store); **2 Treatments**, ONE joined bar A–Z (Acupuncture · Cupping · Diet · Electro · Gua sha · Herbs · Moxa ·
Supplements), pre-ticked on read from the visit (`phTp4ModsAuto`: Acupuncture from the visit kind, Herbs once a formula, a point method or a
visit / phase therapy on this plan), her taps saved only as overrides (`plan.mods`); **3 Duration & frequency**, one length bar (4 wk · 6 wk ·
3 mo · 6 mo · Other ▾) and one rate bar (1× a week · 2× a week · Fortnightly · Monthly), read from the course's dated squares until she
picks (`plan.len`, `plan.rate` = the grid's own rhythm keys); "n visits · to <date>" worked out; a second tap on her pick goes back to the
course's; **4 Review**, 4 weeks after the start (or the end when sooner) until she sets a date (`plan.reviewAt`); once due, a red-lined date,
**Reviewed** (`plan.reviewedAt`), a "Review" tag on the first booking on or after it (Appointments grid + list) and "Review due <date>" on the
visit summary card (`phVsumHtml`). Findings · Diagnosis · Watch · Session grid sit under ONE fold bar, unchanged inside (the grid stays
LOCKED), folded by default, remembered on the device (`lcm-tp4-rest`). Her picks here never rewrite the Session grid's phases. The one read
for other pages is `phTpKeyFour(name, plan?)` (plan defaults to `phTpShownPlan`). Never put a part of the four behind the fold, or the fold
on top, without her word.

**One "what I found" read, and Summary for her follows the Care Plan (her synth22 batch 2, 2026-11-21: "need findings of tongue
abdomen and all diagnostics used", "summary for her is the same as treatment plan"; her picks 1–4, all the recommended one; memory
project_lcm_synth22_careplan_2026_11_21):** `phFindingsRead(rec, name, mode, { parts })` is the ONE read of today's findings: Tongue,
Pulse, Abdomen, Cycle (a cycle-tracked patient: the day and phase), Pain (the pain store's today scores + positive tests) and Blood tests
(the newest value of each marker on a result under 12 months, out of its range), each from its exam's own read and ONLY what is not
normal (a plain normal pulse box, a medium abdomen, "no …" marks are left out). "plain" = her patient's words (the pulse is
`phVsPulseWords`, "tight below the right ribs"); "short" = one clinical line ("Pulse R Chi blocked; L Chi weak", Cun / Guan / Chi
positions, never the organ-zone dump). Acupuncture's Findings line is the short read (`phVisitFndLineHtml`; an exam done with nothing off
reads "Tongue normal"; Change is a 32px chip). Summary for her: What you came in for lists ALL the grouped symptoms ("complaint · how long, with a, b, c and d",
`phVsWithShort`, plain lower-case words; her 2026-11-24 "summary doesnt include all signs symptoms" replaced the first three and "+n"); What I found = the plain read, a line an exam, scans after
it, then the ticked signs BY BODY AREA, one line an area ("Head, mind & sleep: light (Sleep), wakes at 3 am (Sleep)", the area names of `PH_FBR_AREAS`, A–Z inside; her 2026-11-25 "b and c"): signs the complaint's symptoms already name are left out, so are Tongue & pulse (the exam lines say them) and Sex / Age facts. **On screen the first five signs show, then a "+ n more" chip** (`phVsViewHtml`, `phVsAllOpen`); the text, print, Copy and Email always carry every sign; What it means = the Diagnosis (her own Diagnosis words, else its agreed / Likely patterns, the main one first; Possible only when
nothing is Likely); The plan = the Care Plan's four parts (`phTpKeyFour`: "Acupuncture and herbs, weekly for 3 months", "Review on 19
December", "Goal: …"), then the Came in for goals (`phCcGoalLines`), one line a goal word (never twice). With no Care Plan it says what
it said before. Never a second findings reader on a page; a new page that lists findings calls this one.

## 3 · How often each page repeats
| Page | Rule |
|---|---|
| Patient details | Once. **Sex + consent gate the rest** (`phPfGate`; her 2026-11-26 "change it to so the dob doesnt block the file anymore - replace it with consent", then "yes change to sex and consent"). **Past patients count as consented; only new patients need the intake form** (her 2026-11-27 "make it a rule that al past patients have consented and new ones are hte ones that require consent"): past = a booking, logged visit or herb sale dated before 2026-11-27 (`phPfPastPt`, the fixed day `PH_CONSENT_FROM`), read on draw, no consent or date ever written for them. A new patient's consent = the intake form's `rec.consent.on`; her own file needs none. The Start-here card asks Sex, Date of birth (never a lock) and shows Consent: On file, Past patient, or No consent + Send intake link. Never lock a past patient's file for consent. A date of birth still feeds what needs an age. **The page holds what every patient has** (her 2026-10-30 pick): name, sex, DOB, phone, email, body; the partner, the addresses and the health fund are entered where they are read (IVF history's head, a booking's Delivery step, Compose's rebate list) and the page only says what is on file, one grey line, each part a door. The ring counts seven. **The IVF | Off switch** (her 2026-11-21 "toggle off for ivf related questions", picks A; `phIvfOn`, `rec.ivfOn`) sits beside F / M: Off hides the IVF history page, the IVF clinic row, the visit summary's IVF lines and the intake link's IVF / trying-to-conceive questions; nothing saved goes, On brings it back. Unset = worked out: on with an IVF round, an IVF plan or a Fertility complaint (a man: a partner link or a semen analysis); a woman 55 and over off; a man off. Her tap always wins. Never back to IVF history for every woman without her word. |
| Ren | Once. (She skipped the "photos ~3 months old" nudge in Phase 4: none.) **The Ren page is Find the Ren + one search row** (her 2026-10-29 audit picks): the 319-sign board stays folded until she types, picks an area or taps Signs ›; open = the lead family first, Open signs, 32 px rows; the panel on this tab = the figure alone; no photo = a "+ Face" chip, never an empty tile. CURRENT-STATE "The Ren page board". |
| Medical history | Once; changed when something is new (the return-visit question was removed 2026-12-17). |
| Stress & sleep | **No page any more (her pick A, 2026-10-13, `stress-sleep-audit-2026-10-13.html`).** It was "asked once for EVERY patient"; it now lives on **Ask her** (every visit, Usually and Right now): the Sleep topic gained *Hard to fall asleep* and *Wakes in the night or very early*, the Mood topic gained *Low, flat or tearful* and is now always shown. Each answer ticks a new Fang Bing Ren sign (`sleep_onset_hard`, `sleep_wakes`, `mood_low` + `_tend` twins) that makes the Patterns clue `sl_hard` / `sl_wake` / `low_mood`; tapping "hard to fall asleep" or "wakes" also shows the broad sleep sign pre-ticked (`PH_TRI_IMPLIED_BY`). The Energy grid and throat lump were not carried over (Energy is on Today's visit and Fang Bing Ren; throat lump is already a Fang Bing Ren sign). Answers saved before still count and still pre-tick (`PH_PFW_RETIRED`). The mood question on the men's page and the Change of life "Sleep and mood" question went with it. |
| Supplements | Changed on the Supplements page when something is new; no return-visit question since 2026-12-17 (the Supplements page is a checklist table since 2026-10-29, CURRENT-STATE "Supplements"). |
| Blood tests | When a new result arrives: the page opens on **Attach the result** (a photo or a PDF, filed with the photos as "Blood test") beside Paste the report; one table of the markers that count, the values typed in the new column; the rules table lives in the Guide (her 2026-10-29 picks, CURRENT-STATE "Blood tests"). Each result shows its age ("9 months old"); a result **over 12 months old** is still listed and dated but marked "not counted" and gives Fang Bing Ren no clue (`PH_BLD_OLD_DAYS`, `phBldIsOld`). |
| Complaint compass, Cycle, Tongue, Pulse, Abdomen | Every visit (Cycle while on). |
| Fang Bing Ren | Recalculated live on every render, never stored; only her Agree / Not this patient taps are saved. |
| Treatment Care Plan | Built after Fang Bing Ren; reviewed at the end of each phase. **Plans close themselves** (her 2026-10-29 picks): the last planned visit asks once (Close plan · Stay N more, and what happens untouched); the plan closes itself the day after its last visit when nothing more is booked, and a later booking reopens it with N more visits (Undo holds). Cycle plans run a course of cycles from the concern's How long (Weeks 1 · Months 3 · 6–12 months 6 · 1–3 years 12) and ask Close plan · Another cycle on the last cycle's late days; IVF ends at the pregnancy test (positive → Start Pregnancy plan · Keep this plan; negative → Another cycle · Close plan). CURRENT-STATE "Plans close themselves". |
| Treatment, Dispense | Every visit (Dispense when herbs). |

## 4 · What feeds what (influence map)
Fang Bing Ren **reads everything in groups 1 and 2**: complaint (weak),
Ren taps, medical history + notes, Ask her (sleep and mood), supplements (only iron
reaches it — she chose to leave supplements as they are; the other three are
what she takes, not signs of a pattern), blood results (iron, thyroid; only
results under 12 months old), Cycle day log, Tongue, Pulse, Abdomen,
period/change-of-life/men's answers. **She declined a "fed by" strip** (9/10 Phase 3):
do not add one.
- Fang Bing Ren → Treatment Care Plan: **fills the Diagnosis / Goal as editable text only**
  (never a proposal box). → Treatment: **no point-suggestion chips** (removed 2026-10-13, see "NO SUGGESTIONS"
  at the top). → Dispense: **never suggests a formula; the formula is always hers.**
- The complaint compass (Today's visit) → the Log and the visit's Response
  (read when the visit is logged; Treat no longer asks it, her 2026-12-03 note,
  "One-month rhythm" above). **She declined a flag on the plan** (Phase 3): do
  not add one.
- Cycle → Fang Bing Ren, Treatment Care Plan (phase by cycle day, IVF), Treatment.
- IVF history's 6–7 wk scan (one fact on the transfer: `t.hbDate` + `t.hbSeen`, written only there, 2026-11-02) → the Timeline's
  Heartbeat row, the Pregnancy plan's Dating scan, Today's visit's door; every page reads it through `phIvfHbOf` / `phIvfHbScan`,
  never its own copy.
- Treatment saved → files the dated visit (and its dated findings) to the Log.
- Complaint → reorders the plan picker and picks which question sets show.

## 5 · One finding per visit
Tongue, Pulse and Abdomen get **one dated finding per visit**, shown against
the last visit, and Fang Bing Ren reads the latest. **Traced and fixed in
Phase 2 (2026-10-10):** there are still two stores — the standing
`rec.tongueExam` / `constitPulse` / `abdomen` (what the exam pages write; the
live "today" finding) and the dated `rec.visitFnd[sessionId]` (history) — but
they no longer drift: `phExamMirrorToday` copies today's exam into every session
logged today, whichever happens first. They are entered on the exam pages or in the quick sheet over Complaints (since 2026-12-14); the
Treatment tab only shows a summary. (Before this they never talked to each
other, so the same findings were typed twice.) Old data is never deleted.

## 6 · Skipped steps
**Gentle gold nudge only, never a block** ("no tongue or pulse yet · Do it
now ›" on Fang Bing Ren; it still opens). The only hard gate is the existing
sex + consent Start-here lock (past patients count as consented, §3; with its "Later, open it anyway" override).

## 7 · Naming
"Plan" becomes **Treatment Care Plan** everywhere in the app (rail, tab,
headers, buttons, popups). Patient letters and messages are NOT touched. If the
rail text cuts off at 360px, only the rail may use "Care Plan" — and tell her.
Never call it "Treatment plan", "Plan tab" or bare "Plan" in new UI text.
**The rail's numbered steps (her 2026-11-21 simpler navigation, stage 1):** 1 Came in for (Better / worse) · 2 Exam · 3 Diagnosis · 4 Treat, then File ›; the old Treatment / Herbs / Care Plan / Copy for Cliniko steps are the parts of Treat. Her yes covers the rail's "Care Plan" and "Herbs" as PARTS; other UI text keeps the rule above.

## 8 · Build phases — all built and LIVE
Phases 0-6 were built on 2026-10-10 and confirmed on `origin/main` 2026-10-18 (the phase table was folded on
2026-10-25; its detail is in git history). What they left that still holds:
- **Landing:** a return patient (a visit within 12 months, sex + consent, one plan or a booked one:
  `presStagePlanAutoOpen`) opens on Today's visit; anyone else opens on the profile.
- **Next walk** (`presVisitNext`): first visit = file gaps → exam → Fang Bing Ren → Care Plan → Treatment →
  Dispense; return visit = exam first, file gaps after. **Since 2026-11-18 (her "yes", Fang Bing Ren her highest priority) Fang Bing
  Ren and Diagnosis are steps on EVERY visit, return visits with a plan too, and the Care Plan never is** (a tap on its row; the
  one-line glances, `phGlanceHtml`, stay on Today's visit); Dispense only when herbs; a skip is memory only (`presUpSkip`). The gold
  Up next card is gone (2026-10-14).
- **Worth a look** (`phTodayNudgesHtml`): only the missing sex · birth date · phone line. The return-visit supplements and history questions were removed 2026-12-17 (her pick).
- **Herbs at the start of a visit** (her 2026-11-19 "signal at the start of the session whether patient has finished herbs, continuing,
  or stopping herbs", her 8 picks of `mocks/herbs-start-of-visit-mock-2026-11-19.html`): anyone dispensed herbs before today gets ONE
  answer, Finished · Continuing · Stopping, as the first line of the visit AND a chip under the name (the same answer, `rec.herbsSay`
  by day, one door `phHbsWrite`), pre-picked from the last dispense's run-out day. Finished = Herbs stays the visit's step; Continuing
  = Herbs ticked as still taking (Treatment's Still taking is this same answer); Stopping = no Herbs today and no run-out reminder for
  those herbs. No reason asked. Never a second store for it.
- **The Diagnosis list is in groups** (her 2026-11-20 "formulas dont need to be in the diagnosis dropdown. give the dropdown organised
  categories", pick "Body area + TCM patterns"): every Diagnosis box (`data-dxm="cc"` Came in for + the Treatment focus, `"pm"` a pain's)
  opens ONE list, `phDxmPaint` (`.ph-dxm`, its own class: never `.ph-ni-menu`, whose capture handlers would eat it): the musculoskeletal
  terms by body area (`PH_DXM_AREAS`, read from the words), then for cc the TCM patterns (`PH_PAT_DEFS`). **No formula in it.** Letters at
  the start of a word win; Enter / a tap writes through the box's own change handler. A new term joins its area by itself; one no area
  claims lands in "Whole body".
- **Low with a sunken pulse is never a chip or a question** (her 2026-11-20 "this doesnt need sunken pulse sign"): `PH_NQ_NEVER`; Low +
  a sunken or weak pulse still ticks it for Fang Bing Ren.
- **Acupreg's colour is a deeper sage, #4E7A63** (her 2026-11-20 "the green and the white doesnt work well", pick "Everywhere but
  calendar blocks"): white on it 4.9:1; the sidebar's quiet words are 95-97% white mixes of it (4.5:1 or more). Her #8AAB99 stays only on
  Acupreg's calendar blocks (`PH_ACUPREG_COLOUR`).
- **The Pulse page: the box first, then its qualities** (her 2026-11-21 synth22: "i select normal and soft, tagged the right cun,
  then untapped the soft, and tagged the guan but the drawing is not what i want. and why are the pulses missing sometimes when i
  tap", "i often think in the order of: pulse depth, and width/tecture first ... i forget the settings of the first column", "the
  normal pulses are not supposed to appear - its supposed to only be toggled on and off"; her pick "box first, and each column
  charting gets a reset/refresh" + "Only the guide line"; memory project_lcm_synth22_batch_2026_11_21): a tap PICKS a box (its row is
  the depth; outlined + tinted, its name over the rows, "R Cun · Qi", `phPulseSelName`), and the four quality rows (each its usual
  picks, the rest under its More ▾, no tabs) show and change THAT box only: a chip is lit when the box holds it, a tap adds or takes
  off that one quality (`phPulseCellToggle`: one strength, one width a box). The next box starts from its own contents. A tap on the
  picked box, or Esc, lets it go; picking writes nothing; a quality tap with no box picked does nothing. ✕ Erase clears a tapped box.
  **Nothing writes a Normal but her own tap or "All as normal"** (the 11/20 first-tap fill and the stamp-all-lit tap are gone), and the
  key's **Normal chip hides only the faint dashed guide**; her charted marks, Normal too, always draw (the chart and ▶ Play). A
  position's own normal pulse at its normal depth is no Fang Bing Ren sign (`phPulseTplAt` in `phFbrPulseWords`). The chart opens
  still every time (▶ Play moves it). Each position's words say depth against its own normal depth (`phPulsePosWords`). No FBR
  underline on a chip. Right and Left stack when narrow, never a sideways scrollbar. Never bring back the box popup, the lit-brush
  painting, a Normal written by itself or the quality tabs without her word.
- **Findings:** `phExamMirrorToday`'s known edge: a part cleared after it was mirrored stays in that day's dated copy.
- **Left on purpose:** the stored default plan title "New treatment plan" (code compares to it); letters, printed
  plan records and message templates keep "treatment plan".
- **Tongue is a photos page from 2027-01-03 (her 2026-12-31 "i want the tongue page to change to tongue photos page and display everything"; this replaces her 2026-12-04 one top row wherever she has a tongue photo):** every tongue photo by date on top (Natural light, Flash, Sublingual), the chart and the findings under it on the same page, one long page, no tab for it. Tongue photos are shown on Tongue; Photos' Tongue chip opens it. "Old page" on the page brings the top row back and the device remembers it. The Exam rail's parts carry a picture each; Tongue, Pulse, Abdomen and Cycle are a deeper green (her "highlight the ones i use most often"). Never a side line on a rail tab.
A new phase-sized change: build in the sandbox, show her, check 360px + desktop, push only on her "push live".

<!-- ===================== END OF THE LAW ====================== -->
