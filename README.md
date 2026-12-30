# noah-m.github.io

My portfolio. Every project is one folder with one text file in it.

## See it on your computer

```
npm install     (first time only)
npm run dev
```

Then open http://localhost:4321. It updates as you save.

## Change a project

Open `src/content/projects/<project>/index.mdx`. The lines between the two `---` at the top are the title, the summary, the dates and so on. Everything below is the page. Put pictures in the same folder.

- `order: 1` puts a project first on the front page.
- `cover:` is the picture on the front page.
- `draft: true` hides a project from the real site. You still see it with `npm run dev`.

## Add a project

Copy an existing folder, rename it (the folder name becomes the address), and change what's inside.

Pictures and videos inside a page:

```
import Photo from '../../../components/Photo.astro'
import board from './board.jpg'

<Photo src={board} alt="What it shows, for people who can't see it" caption="Shown under the picture" />
```

Add `side` to put a picture beside the text, `wide` for full width, or `zoom` to let people click it for full size. Videos go in `public/video`.

Math is LaTeX between double dollar signs, `$$e = \sqrt{k \rho c_p}$$` in a sentence, or on its own lines for a separate equation:

```
$$
\omega = v \kappa
$$
```

A single dollar sign is just a dollar sign.

## Publish

GitHub rebuilds the site by itself whenever `main` changes on GitHub. It takes a minute or two.

The same files work in both places: the repository `portfolio` shows up at noah-m.github.io/portfolio, and `noah-m.github.io` at the main address. Always write links as if the site is at the main address (`/about/`).

## What's where

| | |
| --- | --- |
| `src/content/projects/` | The projects |
| `src/pages/` | The front page, the About page, and the frame around each project |
| `src/components/` | Photos, videos, and the drawings |
| `src/styles/site.css` | Colours and type. Amber (`--mine`) is the accent colour |
| `astro.config.mjs` | Old addresses that forward to the new ones. They are on resumes I've sent, so keep them |
