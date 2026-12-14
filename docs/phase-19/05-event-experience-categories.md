# 05 — Event Experience Categories (`ServiceCategorySection.tsx`)

Visual evidence: [events_categories.png](file:///C:/Users/Home/Desktop/the-hype-co/docs/phase-19/verification/sections/events_categories.png).

- Renders all `6` documented formats (`01 Corporate Events` through `06 Public & Institutional Events`).
- Titles, index numbers, and factual summaries are rendered visible by default so key information is never hidden behind hover states.
- Each row is a native keyboard-focusable `<button aria-expanded aria-controls>` expanding coordination details and format examples cleanly (`Product Launches` toggled open verified `aria-expanded="true"`, `hidden === false` in `phase19-qa-report.json`).
