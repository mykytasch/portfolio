# Mykyta Shcheholevatyi • Developer portfolio

A bilingual, dependency-free portfolio with two interactive examples. Everything needed to render the page lives in [index.html](index.html), including the icons, CSS and JavaScript. No build step or external service is required.

## Try it locally

Open `index.html` in a browser. Use EN or NL to switch languages.

- **Canvas terrain.** Pause the scene, move the pointer and generate new terrain. The renderer draws 73 rows from back to front and keeps two rows of heights in memory.
- **Request retries.** Compare an identical retry with a conflicting request and invalid input. The JavaScript model uses a fresh in-memory store per scenario. No data leaves the browser.

## Automated checks

With Node.js 18 or later, run the following command from the repository root.

```sh
node test.cjs
```

The tests load the request model from the page, check the response codes, final values and write counts, and validate both script blocks, internal targets and external URL allowlist.

| Scenario | Final response | Writes |
| --- | --- | --- |
| Original reply lost, same request retried | 200 | 1 |
| Same key, changed payload | 409 | 1 |
| Empty name | 400 | 0 |

## Scope

The page simulates HTTP responses locally. A production service also needs durable storage, transactional writes and concurrency control. The automated checks do not exercise a live API or verify browser layout.
