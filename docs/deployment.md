# Deployment — Copper & Thyme editorial preview

Free during the demo. No billing, no purchased domain, no merge to `main`, no changes to JC Pumps.

## Open in Safari

[Copper & Thyme editorial preview](https://htmlpreview.github.io/?https://raw.githubusercontent.com/jcohn1038-ai/Copper-Thyme-preview/6015723eb41917c5b6c6cab34fdfb5e24b77ac4b/demo/index.html)

| | |
|---|---|
| URL | https://htmlpreview.github.io/?https://raw.githubusercontent.com/jcohn1038-ai/Copper-Thyme-preview/6015723eb41917c5b6c6cab34fdfb5e24b77ac4b/demo/index.html |
| Host | Public repo [Copper-Thyme-preview](https://github.com/jcohn1038-ai/Copper-Thyme-preview), rendered over HTTPS |
| Deployed commit | `6015723eb41917c5b6c6cab34fdfb5e24b77ac4b` |
| Source branch | `prototype/v1-editorial` on [Copper-Thyme](https://github.com/jcohn1038-ai/Copper-Thyme) (private; not merged) |

That commit is the journal that was tested: 20 recipes, search, cuisine/skill/time/category filters, cooking mode, a persisted timer, Print / PDF, saved recipes, and kitchen inventory with 250 brand suggestions. Nothing in the demo is paid.

## What GitHub does on every development push

| Workflow | Branches | Role |
|---|---|---|
| `.github/workflows/editorial-preview.yml` | `prototype/**`, `preview/**`, pull requests into `main` | Installs Chromium and runs `demo/smoke.cjs` at 375, 390, 430, and 1280 |
| `.github/workflows/deploy-pages.yml` | `prototype/**`, `preview/**`, plus manual dispatch | Publishes `demo/` and `data/` to GitHub Pages |

`main` is not deployed.

## GitHub Pages is not live yet

The Pages job checks out, builds `_site`, then stops in **Setup Pages**:

`Create Pages site failed. Error: Resource not accessible by integration`

`actions/configure-pages` can create a Pages site only with a token other than `GITHUB_TOKEN`. This repository’s GitHub App token also gets 403 on `POST /repos/jcohn1038-ai/Copper-Thyme/pages`. A workflow permission named `administration` is rejected before the job starts, so it is not set.

The repository is private. Turning Pages on is a one-time choice in **Settings → Pages → Build and deployment → Source → GitHub Actions**, then re-run **Deploy editorial preview to GitHub Pages**. After that, every `prototype/**` and `preview/**` push publishes:

- https://jcohn1038-ai.github.io/Copper-Thyme/
- https://jcohn1038-ai.github.io/Copper-Thyme/demo/

Private Pages need a GitHub plan that includes them, and visitors must be signed in. The public preview above does not. Copper-Thyme was not made public. No deploy key or Actions secret could be stored with the current token, so the private branch does not yet push itself into `Copper-Thyme-preview`.

## Local check

```bash
python3 -m http.server 8000
node demo/smoke.cjs
```

Open `http://127.0.0.1:8000/demo/`.
