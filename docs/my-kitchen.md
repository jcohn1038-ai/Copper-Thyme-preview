# My Kitchen — product requirements

Copper & Thyme is independent of JC PUMPS. My Kitchen is optional; public recipes remain usable without an account.

## Inventory
- Categories: cookware, bakeware, knives, appliances, utensils, measuring, storage, maintenance.
- Add by brand/model search, generic equipment, custom entry, or verified set expansion. Later: barcode/photo recognition with user confirmation.
- Catalog records: stable ID, brand, model, aliases, category, material, lining/coating, dimensions, capacity, heat-source compatibility, oven limit (including lid/handle), source URL, verification status/date. Unknown values stay unknown. Vintage items can be custom entries.
- Inventory records: catalog ID or custom item, quantity, condition, optional purchase date/price, notes, location. Private by default; export/delete supported. No purchase information required.
- Seed brands incrementally: Staub, Le Creuset, Lodge, Tramontina, All-Clad, Mauviel, de Buyer, Demeyere, Nordic Ware, USA Pan, KitchenAid, Vitamix, Cuisinart, Instant Pot, Tiger, Zojirushi, Wusthof, Tojiro, Moritaka, Shiro Kamo, Rosle. Brand coverage is not model verification.

## Equipment-aware recipes
Recipes specify capability requirements, preferred equipment, alternatives, minimum dimensions/capacity and step-specific constraints. Match capabilities before brands. Preserve canonical recipe and version adaptations separately. Show available/missing/unknown equipment and explain each substitution. Adapt batch sizes, heat guidance, timing ranges and visual checkpoints only when justified. Never invent product specifications, assume induction/oven compatibility, or change food-safety endpoints. Ask for missing critical specs. No direct stovetop use of ceramic bakeware unless verified by manufacturer. Respect manufacturer limits; no unsafe substitution. Do not imply exact timing guarantees.

## UX
My Kitchen inventory with category/brand filters, edit/delete, set expansion and duplicate handling. Recipe pages show 'Use my equipment', matched tools, alternatives and missing essentials. Cook mode and print/PDF use the same selected adaptation. Optional 'Cook with what I own' filter. Local-first prototype; authenticated private sync later, with explicit sharing controls. Public recipe links never expose inventory.

## Delivery
1. Schema, generic capability catalog, manual inventory and deterministic matcher.
2. Verified brand/model catalog and set expansion; equipment-aware recipe variants and tests.
3. Private sync, export/delete, optional photo/barcode intake with confirmation.
4. Maintenance notes and optional purchase history; no shopping pressure.

## Acceptance
Test unknown specs, conflicting materials, capacity limits, duplicate sets, custom vintage equipment, ceramic vs enameled cast iron, nonstick heat limits, missing equipment, no inventory, privacy, and mobile layouts. Validate adaptations against canonical recipe and safety constraints. No claim of exhaustive brand coverage or home testing without evidence.
