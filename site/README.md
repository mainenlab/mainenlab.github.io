# mainenlab.org, Astro rebuild (draft)

Photo-led redesign of the lab site, built with the same stack as the lab's other Astro sites
(Astro 6, Tailwind 4 through Vite, static output). It is not live: the live site is still
`index.html` at the repository root, and `_config.yml` keeps this folder off it.

```
cd site
npm install
npm run dev     # http://localhost:4321
npm run build   # static site in dist/
```

## Content

- `src/data/themes.ts`: research themes. Each becomes a page under `/research/<slug>/`.
  `draft: true` shows a "Draft wording" label while the human-research text is being written.
- `src/data/papers.json`: published papers and preprints only, tagged with theme slugs.
  DOIs come from the CV (`zmainen/personal`, `professional/cv/data/publications.yaml`).
- `src/data/people.ts`: members (from the record in `professional/record/people`),
  collaborators and alumni, kept as three separate lists.
- `public/photos/`: Latent States camp photos (from `haak-world/haak-web/latentstates`),
  resized to 1800 px. No animal photos on this site.

## Before it goes live

- Settle the human-research wording and remove the draft labels.
- Confirm the remaining people details (see the note in `people.ts`).
- Replace the root `index.html` with a GitHub Pages workflow that builds `site/`.
