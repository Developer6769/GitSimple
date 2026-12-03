# GitSimple

GitSimple is a beginner-friendly handbook for Git and GitHub, organized around practical developer problems. It includes 31 guides, 66 Git command references, five GitHub feature references, a learning roadmap, and a safe terminal simulator.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. To create and run a production build:

```bash
npm run build
npm start
```

Run the TypeScript check with:

```bash
npm run typecheck
```

## Technical overview

- Next.js 15 App Router, React, and TypeScript.
- Tailwind CSS with theme-aware CSS variables; Lucide React icons.
- Guide and command content is maintained in [`lib/content.ts`](./lib/content.ts).
- Guides are statically generated. Search and filters run in the browser.
- Theme, bookmarks, and lesson progress are stored in browser `localStorage`.
- The terminal is an allowlisted simulation. It does not execute shell commands or access project files.
- No account, database, external API key, or certificate is needed to run the site.

## Certificates and licenses

### Project license

The original GitSimple project files are made available under the MIT License. See [`LICENSE`](./LICENSE) for the complete terms and copyright notice. This license does not replace the licenses of third-party software or assets.

### Certificates

No application certificate files were supplied for GitSimple. Local development does not require one; production TLS is normally configured by the hosting provider. Never commit private keys to this repository.

### Third-party dependency licenses

[`THIRD_PARTY_NOTICES.txt`](./THIRD_PARTY_NOTICES.txt) contains the declared license and available original license/notice text for every installed npm package, including transitive and development dependencies. Regenerate it after dependency changes with:

```bash
npm install
npm run licenses
```

The inventory reports packages whose installed folders do not include a recognizable license text; verify those with their upstream maintainers before redistribution. The lockfile records dependency versions but does not replace license notices.

### Font licenses

The site loads Inter and JetBrains Mono from Google Fonts. Their SIL Open Font License 1.1 texts and copyright notices are preserved in [`licenses/`](./licenses/).

### Preserving notices and certificates

Do not remove or alter the project MIT notice or third-party copyright/license notices when redistributing applicable copies. No application certificate files were supplied; local development does not require certificates. Configure production TLS through the hosting provider, and never commit private keys.
