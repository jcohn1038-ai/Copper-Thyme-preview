# Copper & Thyme — V1.3 preview files

Byte copy of the public app shell from `jcohn1038-ai/Copper-Thyme` commit `78dfb061d073c9851f023dea7039ec15452d4799` (branch `quality/v1-3-local-profile`), plus 20 generated recipe PDFs.

`demo/app.js`, `demo/recipes.js`, `demo/style.css`, `demo/index.html`, `demo/sw.js`, and `data/equipment/*` match that commit. Recipe text was not rewritten. The PDF generator in that commit renders each guide but does not write the files; the PDFs in `demo/pdfs/` were saved from that same renderer.

Rollback tags, not overwritten:

- `rollback/v1.1-cookalongs` — previous detailed cook-along preview
- `rollback/v1.1-editorial` — earlier editorial preview

GitHub Pages could not be created with the available token (`POST /pages` returns 403). Do not merge this into Copper-Thyme `main`.
