# Copper & Thyme V1 architecture

## Scope
Copper-first positioning, broad equipment compatibility. Preserve 20-recipe launch plan including eight baking recipes. All demo features free; no checkout or paywall. Public recipes and care guides accessible without login. No changes to JC PUMPS.

## Stack
Next.js App Router, TypeScript strict, React, CSS design tokens, Supabase Postgres/Auth/private Storage, SQL migrations and generated database types. PWA manifest, service worker with explicit public-content caching, IndexedDB for local inventory and cook sessions, opt-in sync with revision checks and conflict handling. Vercel deployment; separate dev/staging/prod. Sentry with PII scrubbing; privacy-conscious analytics via typed event adapter. Stripe web billing and native store billing adapters later; server-side entitlements, signed idempotent webhooks. Demo grants all features server-side without payment collection.

## Data model
brands, equipment_models, equipment_specs (field provenance and verification), inventory_items (owner, optional catalog reference, custom brand/model, lining, dimensions, condition, revision), inventory_photos (private object key), condition_events, maintenance_events, care_guides and guide_versions, recipes and recipe_versions, ingredients, recipe_steps, equipment_requirements, technique_guides, adaptation_rules, cook_sessions, favorites, entitlements, billing_events. Public reads only for published versions. RLS owner policies for private records; service credentials server-only. Custom/unbranded entries always allowed. Unknown specifications stay unknown. User photos never included in public sharing by default.

## Safety
Distinguish tin, stainless, silver, nickel, unlined and unknown copper. Do not assume vintage maker or lining from photos. Tin: avoid empty preheat/high heat, abrasive cleaning and metal utensils; manufacturer guidance governs limits. Exposed copper in cooking surface or unknown damaged lining: stop and seek qualified assessment; no acidic food in unlined copper. No DIY retinning instructions in MVP; explain professional restoration and inspection. Never alter safe food endpoints. Deterministic capability matching, explicit unknowns and substitutions, versioned rules; no AI-generated safety overrides.

## UI
Home, My Kitchen, Care, Recipes, Techniques, Cook mode, Settings. Warm ivory #F7F3EB, charcoal #242B25, copper #B47B50, thyme #78846D. Accessible contrast, reduced motion, large touch targets. Inventory photos, condition history, care checklists, recipe search by cuisine/category/skill/active and total time/equipment, shareable URLs, print/PDF from same recipe version, step timers based on persisted deadlines. Offline cook mode for explicitly saved recipes; browser background notifications not guaranteed.

## Structure
src/app/(public), src/app/(account), src/app/api, src/features/{inventory,catalog,care,recipes,cook,techniques,billing}, src/components/ui, src/lib/{db,auth,offline,analytics}, src/domain, content, supabase/migrations, tests/{unit,integration,e2e}, docs. Keep domain logic independent of UI and storage. Validate content schema in CI.

## Release gates
20 complete recipes with accurate test status; 8 baking; initial care guides with source review; custom inventory CRUD and photos; safe adaptations; recipe filtering; cook mode; print/PDF; mobile 375/390 px and tablet; accessibility; RLS cross-user denial; offline recovery and timer resume; no private caching leakage; backup/restore exercise; dependency and secret checks. No claims of production readiness until deployed staging tests pass. No commerce/community/video generation in first release; reserve interfaces only. Brand/trademark review before public commercial launch.
