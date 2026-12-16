# fleetrd website

The website for [fleetrd](https://fleetrd.com), an open-source infrastructure engine for Kubernetes. For now it is a single coming-soon page.

It's a [Next.js](https://nextjs.org) App Router site with Tailwind CSS. Every route is prerendered at build time.

## Develop

You need Node.js 20.9 or later.

```console
$ npm install
$ npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run build` | Builds the site for production |
| `npm start` | Serves the production build |

## Layout

| Path | What it holds |
| --- | --- |
| `src/app/page.tsx` | The coming-soon page |
| `src/app/layout.tsx` | Site metadata, fonts and the theme |
| `src/app/globals.css` | Tailwind, limited to the brand tokens |
| `src/styles/tokens.css` | The fleetrd design tokens: color roles for both themes, spacing, type |
| `src/brand/logo.ts` | The logo files as path data |
| `src/components/` | `Logo`, `Status` and `FleetGrid`, built to the design system |
| `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` | Browser and home-screen icons |
| `public/fleetrd-og-card.png` | The social preview card |

## Brand

The site follows the fleetrd design system: square edges, real output, one signal. In short:

- **Square or nothing.** Every corner is square. Tailwind has no radius or shadow scale here, and only the brand's color roles (`bg`, `fg`, `fg-muted`, `line`, `signal` and so on).
- **The logo** comes from `src/brand/logo.ts` through the `Logo` component, in one solid color. Don't redraw it or set "fleetrd" in a font. The horizontal lockup is the default, at 20px tall or more.
- **One signal.** International orange marks the one thing that needs a human. A composition such as a landing section gets exactly one orange block or word.
- **Type.** Archivo for headlines and running text; Martian Mono for anything a machine would say: commands, labels, status words, numbers. Labels are uppercased with CSS, not in the source.
- **Structure, not ornament.** Separate things with 1px rules, surface shifts and the grid. No shadows, gradients, blur or rounded shapes.
- **Motion is instant.** The only animation is the 1s hard blink of a running status pip or terminal cursor, and it stops under `prefers-reduced-motion`.
- **The fleet grid** (`FleetGrid`) is the one graphic device: 48px square modules on an 8px gutter, with exactly one orange module. Never put words on it.
- **Voice.** Plain and specific. Sentence case everywhere, and fleetrd is lowercase even at the start of a sentence. No hype words or exclamation marks; say plainly what fleetrd doesn't do yet.

## License

Apache-2.0. See [LICENSE](LICENSE).
