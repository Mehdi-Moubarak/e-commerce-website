# UX/UI Redesign — Sustainability Reporting "Data Collection" Page

Redesign of the standard-navigation page (Topics → Disclosures → Data Points) to
surface **two independent progress dimensions** — *completion* and *validation* —
without turning the page into a dashboard.

- `mockup.html` — self-contained high-fidelity mockup (open in any browser, 1600×1000)
- `mockup.png` — rendered visual concept

---

## 1. The core design idea: one bar, two layers

Because validated data points are always a **subset** of completed ones
(À faire → En cours → Complet → Validé), the two dimensions can share a single
progress bar rendered as two layers:

```
[████████░░░░░░░░░░░░]
 ▲violet  ▲teal   ▲grey
 validé   complété restant
```

- **Violet** = validated portion
- **Teal** = completed but not yet validated
- **Grey** = remaining work

One visual element communicates both dimensions and, crucially, the *gap between
them* — which is exactly what tells a user "this is done but still needs review".
This pattern is repeated identically at every level (topic tree mini-bars, topic
summary, disclosure cards), so users learn it once.

## 2. Layout description

The three-pane structure of the current page is preserved (app sidebar /
standard tree / disclosure panel). Topic and disclosure **order is never
changed** — no sorting, no reordering.

### Topic tree (left navigation)
Each topic row keeps its label and gains two compact, non-intrusive indicators:
- a tabular count `3/8` (complete disclosures / total) — readable without color,
- a 34px **dual mini-bar** (the same violet-over-teal layering).
- A topic that is fully validated swaps the bar for a small violet double-check,
  rewarding completion and letting users skip it visually.

### Topic header (right panel)
The current unlabeled red/grey bars are replaced by two **labeled summary
blocks**: "Complétion 44%" and "Validation 13%", each with its own icon
(check-circle vs. shield-check), a single-color bar, and a sub-line in plain
language ("3 / 8 divulgations complètes · 28 / 64 points de donnée"). Labels and
counts remove all guesswork about what the percentages mean.

### Status filter row (quiet, optional)
A single row of count chips — *Toutes · À faire · En cours · À valider ·
Validées* — lets a user answer "what needs my attention?" in one click.
Filtering only **hides** cards; it never reorders them, so the standard's
structure stays intact. The counts alone are useful even when no filter is
applied. A small legend on the right explains the bar colors once per page.

### Disclosure cards
Card anatomy, top to bottom:
1. **Code badge** (e.g. `305-1`) — unchanged, primary anchor for professional users.
2. **Status chips** (top-right): completion status with icon + text
   (dashed circle "À faire", half-disc "En cours", check "Complet") and, when
   relevant, a validation chip (filled shield "Validé", dashed-outline shield
   "À valider").
3. **Title** — unchanged.
4. **Footer**: data-point count (`8 / 12 points de donnée`), the dual progress
   bar, and explicit percentages ("67% complété · 25% validé").

A 3px **left border accent** mirrors the dominant status (grey / blue / teal /
violet) so the column scans vertically at a glance, while never being the only
encoding.

## 3. Rationale for the major decisions

| Decision | Why |
|---|---|
| Layered single bar instead of two bars per card | Two bars per card doubles visual noise and forces the user to mentally subtract them; the subset relationship makes one layered bar both more compact and more meaningful (the teal "gap" *is* the to-validate backlog). |
| "À valider" as an explicit dashed chip | "Complete but not validated" is the state that most needs attention from reviewers; making it a named state (rather than something inferred from two numbers) directly serves "identify which disclosures require attention". The dashed outline signals *pending* vs. the filled "Validé" chip. |
| Icon + text on every chip | Accessibility: status is never communicated by color alone. Shapes differ too (circle family = completion, shield family = validation), which also keeps the two dimensions conceptually separate. |
| Teal/violet color pair | Distinct from the brand green of the navigation, distinguishable under deuteranopia/protanopia, and avoids red/amber alarm semantics — empty data points are normal work-in-progress, not errors. |
| Filters instead of sorting | Honors the "no reordering" constraint while still letting users isolate work; one click, no learning curve, order preserved. |
| Counts (`3/8`, `8/12`) next to every bar | Percentages alone mislead at small denominators; counts ground the bar, support keyboard/screen-reader users, and scale to large standards. |
| Summary kept to two small blocks | Keeps the page a navigation layer: no charts, no trends, no KPIs — only the minimum aggregate needed to orient before drilling in. |

## 4. Recommendations

**Topic level:** show `complete/total` count + dual mini-bar in the tree;
fully-validated topics collapse to a single check glyph. Don't show percentages
in the tree — too dense at that size.

**Disclosure level:** dominant status chip (the furthest state reached) +
"À valider" secondary chip when completion outruns validation + dual bar with
explicit counts. The dominant-status rule means a card never shows more than
two chips.

**Interaction:** the whole card remains the click target (opens data points);
chips and bars are passive indicators with tooltips — no new interactions to
learn.

## 5. Alternatives considered

1. **Two separate progress bars per card** — rejected: doubles chrome on every
   card, pushes the page toward a dashboard feel, and the relationship between
   the two numbers is left for the user to compute.
2. **Donut/ring indicators per card** — rejected: rings read poorly at small
   sizes, can't show two dimensions without exotic dual-ring patterns, and
   waste horizontal space in a card grid.
3. **A status matrix/table view** (rows = disclosures, columns = statuses) —
   rejected: efficient for auditors but turns navigation into reporting,
   conflicts with the card-based mental model users already have, and handles
   long disclosure titles badly.
4. **Single combined status only ("Validé" swallows "Complet")** — rejected:
   hides the completion/validation gap, which is precisely the new information
   the feature must surface for the review workflow.
5. **Badges with counts only, no bars** — rejected: scans well for status but
   loses the at-a-glance sense of *how far along* a partially-complete
   disclosure is, which users rely on to pick what to work on next.

The proposed solution keeps every element the current users already know (tree,
code badges, cards, order), adds exactly one new visual primitive (the layered
bar) and one new named state ("À valider"), and repeats them consistently at
every level — minimal cognitive load, scales to standards with many topics and
disclosures.
