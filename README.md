# ts7-vite-demo

A minimal Vite app pinned to `typescript@7.0.2` (the native Go-based compiler), with Vercel Routing Middleware, deployed on Vercel.

Live: https://ts7-vite-demo.preview.anna-support.com

## Notable finding

With `typescript@7` installed, a root-level `middleware.ts` (Vercel Routing Middleware) fails to build — both in local `vercel build` and on Vercel's build machines (reproduced on Vercel CLI v54.21.1 and v56.2.0):

```
Error: Cannot read properties of undefined (reading 'readFile')
```

The middleware builder compiles `middleware.ts` with the project-local TypeScript ("Using TypeScript 7.0.2 (local user-provided)"), but `typescript@7` is ESM-only and no longer exposes the classic compiler API (`require('typescript')` throws; only `./unstable/*` native bindings exist), so the builder dereferences `undefined`.

**Workaround:** write the middleware as plain JavaScript (`middleware.js`) — see this repo's history for the `.ts` → `.js` switch. The regular app build (`tsc && vite build`) is unaffected; `tsc` 7 type-checks fine.

## Commands

```sh
npm install
npm run dev     # local dev server
npm run build   # tsc 7 type-check + vite build
vercel deploy   # deploy to Vercel
```
