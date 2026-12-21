# Contributing to ARA 3099 · 30xx Family Catalog

Thanks for helping keep the hub catalog of the 30xx family accurate and complete.

## Principles

- **Local-first:** the catalog is a single self-contained page (`index.html`). No server, no account, no tracking, no external requests. Preferences stay in the browser under `ara3099:` keys in `localStorage`.
- **Complete by construction:** the catalog lists **99 of 99 agents (ara3000–ara3098)**. Any change that drops, duplicates or renumbers an agent is a breaking change and must be called out explicitly.
- **Trilingual parity (i18n):** every user-facing string exists in English, Portuguese (pt-BR) and Spanish (es). If you add or change a string in one language, update all three in the same commit — EN/PT/ES parity is a release requirement, not a nice-to-have.
- **No build step:** plain HTML/CSS/JS in one file. Do not add bundlers, frameworks or dependencies.
- **Catalog, not agent:** this hub links out to each agent's own page/repository; agent-specific content belongs in that agent's repository, not here.

## Before you commit

1. Open `index.html` in a browser, check all three languages, and confirm the counter still reads 99 of 99 agents.
2. Try search, category filters and favorites — the three ways visitors navigate the 99 cards.
3. Run the test suite:

   ```sh
   node tests/run.mjs
   ```

   It must pass with no failures; it verifies the 99/99 count and the ara3000/ara3098 endpoints.
4. Keep `README.md`, `README.pt-BR.md` and `README.es.md` in sync when behavior changes.
5. Update `docs/guide.md` and `examples/scenarios.md` when you add a feature, keeping the EN/PT/ES sections parallel.

## Commits and pull requests

- Small, focused commits with imperative messages ("Add category filter", "Fix ara3098 card link").
- One topic per pull request; describe what changed in each language if strings were touched.
- Never commit personal data or exported favorites.

## Reporting issues

Include the language in use, the browser, and the exact steps that reproduce the problem. If an agent card is wrong, name the agent number (for example ara3098) and what the card should say.
