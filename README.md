# DevToolbox MVP

A browser-first collection of developer utilities built with Next.js, React and TypeScript.

## Requirements
- Node.js 20.9 or later
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
```
Because `next.config.ts` uses `output: "export"`, the static website is generated in `out/`.

## Included tools
1. JSON Formatter / Validator
2. JWT Decoder (decode only; does not verify signatures)
3. Base64 Encoder / Decoder
4. URL Encoder / Decoder
5. UUID Generator
6. SHA-256 Hash Generator
7. Unix Timestamp Converter
8. JSON Diff Checker (top-level key comparison)

## Architecture notes
- Tool metadata is centralized in `src/lib/tools.ts`.
- Tool implementations are grouped in `src/features/tools/`.
- The shared workspace is in `src/components/tools/ToolWorkspace.tsx`.
- All included tools run locally in the browser. Input is not sent to a server.
- Favorites and recent tools are stored in localStorage.

## Before public launch
- Add automated tests for every utility and edge case.
- Review accessibility and mobile behavior.
- Add privacy policy, terms, contact details and SEO metadata.
- JWT decoding is not token verification. Never treat decoded claims as trusted.
- Hashing uses the browser Web Crypto API and requires a secure context (HTTPS or localhost).
- Check current Cloudflare Pages / Next.js deployment compatibility before choosing the final deployment adapter.
