# Copper & Thyme — V1.1 editorial review build
Serve repository root with `python -m http.server 8000`, open http://localhost:8000/demo/. No dependencies or account required for the static application. All demo content free.
- 28 recipes in the journal (8 baking). 335 structured steps. The original 20 records keep their sources and their 254 steps. Eight Italian-collection recipes are integrated (piccata is labeled Italian-American). The Italian cuisine filter also includes the existing focaccia. The eight new recipes are original editorial methods and are not personally kitchen-tested. Eleven contradictory stage photographs stay quarantined. Expanded guidance needs editorial and kitchen review.
- Grouped ingredients, preparation timelines, equipment, step timing, sensory checkpoints, corrections, and storage. Search, cuisine/skill/category/total-time filters, saved recipes, versioned ingredient checks and cooking progress, print-to-PDF.
- Up to 12 named independent timers per recipe session, with deadlines persisting across step navigation and reload. No guaranteed background alerts. Ingredient and equipment reference inside cooking mode.
- Browser-local custom equipment inventory and brand suggestions, including the 250 candidate brands. Equipment adaptation is not implemented.
- Selected editorial stock photographs with attribution, not photographs of tested recipes. Step-specific photography remains pending.
- Browser checks and standalone preview packaging run via the editorial-preview workflow; check the exact commit's CI result before release.
- Missing: complete kitchen testing, step-specific photographs, serving scaling, equipment adaptation, cloud accounts/sync, true offline PWA, dedicated PDF downloads and durable hosted deployment.
- No private data sent externally; local storage only. No billing or JC PUMPS changes.
