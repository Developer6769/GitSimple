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

No project license has been selected, and this repository does not currently include a `LICENSE` file. No license for reusing or redistributing the GitSimple project is granted by this README.

### Certificates

No application certificate files were supplied for GitSimple. Local development does not require one; production TLS is normally configured by the hosting provider. Never commit private keys to this repository.

### Direct dependency license notices

These are the license identifiers declared by the direct dependencies in the installed package metadata:

| Package | License |
| --- | --- |
| `lucide-react` | ISC |
| `next` | MIT |
| `react` | MIT |
| `react-dom` | MIT |
| `@types/node` | MIT |
| `@types/react` | MIT |
| `@types/react-dom` | MIT |
| `autoprefixer` | MIT |
| `postcss` | MIT |
| `tailwindcss` | MIT |
| `typescript` | Apache-2.0 |

This is an inventory of direct dependencies, not every transitive package. Dependency license texts, copyright notices, and other attributions remain with their original packages in the installed dependency tree; do not remove or alter them when redistributing those packages. The lockfile records dependency versions but does not replace their license texts. No dependency license copies were present in the project root to move or edit.
