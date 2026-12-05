# V1.4 — owner UAT backlog (3/5)
Source: owner V1.3 acceptance report, December 5. Do not close based solely on Chromium automation.

| ID | Priority | Finding | Acceptance criterion | Current state |
|---|---|---|---|---|
| CT-01 | P0 | Browser history fails | Recipe search and filters restored on Back, Forward returns to detail; real Safari test | Implemented / automated pass / device pending |
| CT-02 | P0 | Airplane mode full reopen fails | Verified cached state, close Safari, relaunch offline, profile and recipes intact; home-screen and normal browser tested | Implemented cache/manifest/status / fresh-page automated pass / device pending |
| CT-03 | P0 | PDF viewer traps navigation | PDF opens separately; in-app guide route has explicit return; download verified | Implemented / automated pass / device pending |
| CT-04 | P0 | Blank screens, temporary hosting | Stable direct HTTPS; no transient tunnel; production cold/warm and relaunch checks | Infrastructure blocked pending owner Pages setup or other stable host |
| CT-05 | P1 | Missing images for cards | 20/20 distinct correct finished-dish assets, verified rights and visual review | Shot list ready; asset production pending |
| CT-06 | P1 | Missing stage images | Key stage list in data/media-uat-production.json; approved images across recipe, cook mode and PDF | Shot list ready; asset production pending |
| CT-07 | P1 | Homepage/cards feel prototype | Real-device review of redesigned home, library, detail and cook pages, photo coverage; user rating >=4/5 | Incremental styling only; full visual redesign pending |
| CT-08 | P1 | Brand dropdown clutter | Equipment-type candidate shortlist, search, custom brand fallback, preserve old entries | Implemented / automated pass |
| CT-09 | P1 | Appliance fields, category navigation | Category first; only relevant types and materials; no generic appliance materials | Implemented / automated pass; owner retest |
| CT-10 | P1 | PDF completeness/presentation | All 20 guides reconciled with canonical ingredient groups, steps, notes; visual inspection and stage assets | PDFs regenerated; independent editorial/visual review pending |
| CT-11 | P1 | Prep and equipment guidance unclear | Actionable prep order and realistic substitutes/requirements per recipe; confirm checkpoints | Copy improved; recipe-by-recipe editorial review pending |
| CT-12 | P2 | Profile edit unclear | Explicit save confirmation, survives reload, no data loss | Implemented / automated pass |
| CT-13 | P2 | Negative troubleshooting wording | Helpful hints throughout app and PDF, preserve safety corrections | Implemented |

Preserve passing features and all 20 recipes, 254 steps, timers, backups, inventory and local profile. No paid services, deployment, merge or JC PUMPS changes. Do not claim production readiness until P0 items are verified on an actual iPhone and photo/presentation gaps are addressed.
