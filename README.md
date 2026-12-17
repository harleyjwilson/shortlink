# shortlink

A little URL shortener powered by Bunny.net Edge Scripting.

## Make Your Own

1. Fork this repo and replace `homepage` and the entries in the `shortlinks`
   map in [`script.ts`](script.ts) with your own.
2. Create a **Standalone** Edge Script on Bunny.net. Add its script ID and
   deployment key as `SCRIPT_ID` and `DEPLOY_KEY` under your GitHub repo’s
   **Settings → Secrets and variables → Actions**.
3. Push or merge to `main` to deploy. You can also run **Deploy shortlink**
   manually from `main`.

To use your own short domain, add it to the script’s linked Pull Zone, point
DNS at the Bunny hostname, and enable HTTPS.

## Add Link

Add a path and destination to the `shortlinks` map, like the existing `/resume`
entry.

```ts
["/resume", `${homepage}/resume/`],
```

Every request gets a `302` redirect. Paths match exactly, and `/` and unknown
paths go to `homepage`.

Inspired by [Cassidy Williams’s cass.run](https://github.com/cassidoo/cass.run).
