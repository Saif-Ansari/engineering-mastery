# Interface and interaction reference

Studio is the default. Paper offers the same layout with a light reading surface. Use restrained borders, consistent alignment and generous space between sections. Keep the strongest contrast for the next useful action.

## Visual reference

These values capture the prototype direction. Verify contrast, keyboard focus and text scaling during implementation.

| Role | Studio | Paper |
| --- | --- | --- |
| Page | #131724 | #FAF9F2 |
| Raised surface | #212941 | #E6EEE4 |
| Text | #EBEFFF | #233E34 |
| Secondary text | #ACB6D1 | #536E62 |
| Accent | #B0C2FF | #205D4C |
| Divider | #323A50 | #CDDBD0 |

Use system sans for navigation, a readable sans for Studio, optional Georgia for Paper prose and monospace for code. Start with 17–18px prose, 1.6–1.75 line height, 14px controls and 28–32px lesson titles. Use a 4px spacing scale, 8px controls and 12–16px panels. Never rely on colour alone.

## Home and library

    Engineering Mastery                        Search   Saved   Settings
    Home     Library     Practice     Progress
    ────────────────────────────────────────────────────────────────────
    Continue · JavaScript                                  line artwork
    The Event Loop
    [ Continue reading → ]

    Suggested for you                                      Change
    [ Explore another subject ]       [ Quick recall ]
    Other recent lessons                                   All subjects
    React                 Rendering and commits                    Read

Keep the home illustration quiet and decorative. Use paired suggestions only when useful. On narrow screens, stack when labels would wrap awkwardly. In Library use grouped lists with a title, section count and progress. Avoid grids of identical large cards.

    Library / JavaScript
    01   Values, Types and References                  13 sections
    02   Scope and Closures                            13 sections
    …
    05   The Event Loop                                13 sections
         Continue · Walking through an example

This illustrates a populated library. For the first topic show only what exists. Do not replace this list with a featured lesson, its internal outline or an unrelated subject.

## Reader

    Engineering Mastery                                    Theme   Aa   Save
    ────────────────────────────────────────────────────────────────────────
    JavaScript / 05       │  Sections   JavaScript / The Event Loop
    The Event Loop        │  Learn    Revise    Interview              Note
                          │
    01 The idea           │  SECTION 04 OF 13
    02 The parts          │  Why does 6 print before 4?
    03 Step by step       │  Explanation and mental model
    04 Worked example     │  ┌─────────────────────┬──────────────────────┐
    …                     │  │ Highlighted code    │ Output and queues    │
    13 Check yourself     │  │                     │ Back      Next step  │
                          │  └─────────────────────┴──────────────────────┘
                          │  Real application · common mistakes · recall
                          │  Previous section                 Next section

- Wide desktop keeps the outline and article in one grid. Centre the whole grid up to about 1350px. Allocate 215–280px for the outline, 25–48px for the gap and the remaining width to content. Never centre a narrow article independently beside a far-left sidebar. Limit prose to around 65–76 characters per line. Give examples, diagrams and tables the full article width.
- At approximately 1100px of available width, show code and execution state side by side when both fit. Stack below that. Use normal page scrolling, with horizontal overflow confined to long code or tables.
- Tablet prioritises reading. Use a dismissible outline, larger touch targets and a collapsible note editor. Landscape can show the outline if there is room. Phone uses one column. Focus hides the outline at any size.
- Keep the active section obvious. Restore focus after closing a panel. Keep section navigation distinct from example steps. Show notes on demand without a permanent third column.
- Preserve reading position across mode changes. Keep explanations visible. Expandable answers, optional detail and an accessible text alternative accompany interactive content.

## Remaining screens and states

Practice groups short exercises separately from on-demand interview work. Progress separates visits, completion and confidence. Saved separates bookmarks from notes. Search groups matching sections under their topics. Empty states offer a relevant action. Missing pages link back to the library. If saving fails, keep reading usable and explain that changes may not persist.

Verify desktop at 1440 and 1600px, tablet at 768 and 1024px, phone at 360 and 390px, both themes, keyboard-only navigation, reduced motion and 200% zoom.
