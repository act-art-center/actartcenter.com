# ACT blog release gate

For each post add `question`, `related` (one or two other slugs), `cta` and local `path` in `src/lib/post-guides.json`. Verify question fidelity and add article-specific topics in `src/lib/post-seo.ts`. Use Node 22.13+ or 24.

Use the project Node 22 runtime and `npm run build` (direct `next build` skips npm lifecycle hooks). Run `npm run prebuild` for the offline check alone and `node --experimental-strip-types --test scripts/posting-gate.test.mjs` for regression tests. No new packages or external requests.

Only the 32 exact article revisions frozen at `cd09092fcff1f975ed6d043f9bb78789040899f3` may omit evidence, with a warning per exception. Never regenerate `scripts/posting-legacy.json` as part of publishing. Structural errors always fail. Removing a post requires removing its body and incoming links. New and changed posts need an entry keyed by slug in `docs/posting-evidence.json`. The failing check prints the revision digest of metadata, literal body and local image bytes. Resolve structural errors first, then obtain review and approval for that exact revision.

Required record (replace every placeholder, not a grant of approval):

```json
{
  "<slug>": {
    "revision": "<digest>",
    "approval": { "by": "<authorized approver>", "copyAndImages": true, "ref": "<approval record ID>" },
    "research": { "verified": true, "sources": ["<primary source HTTPS URL>"] },
    "images": {
      "/images/blog/<file>.webp": { "source": "<original asset ID or HTTPS URL>", "rights": "<license or permission record ID>" }
    },
    "privacy": { "cleared": true, "ref": "<privacy review ID>" },
    "humanReview": { "passed": true, "reviewer": "<editor ID>", "ref": "<review ID>" }
  }
}
```

Use `Stella Ko` or `Henry Oh` only after verifying explicit authorization for final copy and images. Record each distinct hero and inline asset. Keep private messages, case details, consent forms and credentials out of the repository; use opaque references to controlled records. Reviewers must verify those records, research quality, editorial accuracy, privacy and rights independently. The gate checks declarations, not their truth.

Use quoted HTML attributes, local raster images with inline alt text, root-relative links to actual pages, files or posts, and HTTPS external URLs. The gate checks local files and routes, not remote availability, fragments, image decoding or rendered appearance. Check these separately before release.
