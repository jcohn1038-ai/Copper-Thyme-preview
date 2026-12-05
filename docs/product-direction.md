# Product direction — supersedes conflicting copper-first scope in architecture-v1.md

Copper & Thyme is a premium, equipment-agnostic culinary platform for home cooks, not a copper cookware care app. Primary value: hundreds of excellent recipes, effortless discovery, detailed interactive cooking, shareable PDF guides, culinary education and optional equipment-aware adaptation. Copper is branding, not a requirement. All demo features free.

## Priority
1. Recipe catalog and discovery: launch with 20 complete recipes including 8 baking/pastry; scale toward hundreds. Filter cuisine, category, skill, active/total duration, dietary needs, equipment and cleanup. Search ingredients and titles. Preserve exact home-tested versions and distinguish untested drafts.
2. Recipe detail and cook mode: ingredient scaling with exceptions, mise en place, clear steps, visual checkpoints, concurrent timers, progress recovery, troubleshooting, accessible mobile-first UI.
3. Sharing: public recipe URLs without login; printable/PDF guide generated from same version. Future video scripts and assets.
4. My Kitchen: optional inventory, custom brands/models, broad equipment catalog, safe capability-based adaptation, generic alternatives. No equipment purchase required.
5. Learn: techniques linked contextually to recipes. Equipment care is optional contextual help inside My Kitchen; no standalone care tab or 12-guide launch gate. Defer restoration, commerce and subscriptions.

## Navigation
Home, Recipes, My Kitchen, Saved; contextual Learn and full-screen Cook Mode. Recipe-first home screen with collections, search, continue cooking, and recent additions. Public browsing requires no account.

## Engineering
Retain Next.js/TypeScript/PWA/Supabase direction and security/offline/content-versioning principles from architecture-v1.md. Prioritize working vertical slice over further planning. First release gates: 20 complete recipe records, search/filter, recipe detail, cook mode, printable guides, mobile accessibility and tests; inventory and adaptation must be tested before being advertised as working. Care content is not a release blocker. No changes to JC PUMPS. No claims of home testing without evidence.
