# Cinema Manual

The player manual for Cinema, a camera mod for ASKA. Read it at <https://mugsy33-aska.github.io/cinema-manual/>.

## Edit the manual

1. Each page is a file in `src/content/docs/`.
2. Pictures go in `src/assets/` as WebP files, and a page shows one, or two to compare, with the `Shot` component.
3. Clips go in `public/clips/` as MP4 files, and a page shows one with the `Clip` component. Add only finished, compressed clips, because Git keeps every version of a file.
4. The menu is the `sidebar` list in `astro.config.mjs`.

## Preview and publish

```powershell
npm install
npm run dev
```

A push to `main` builds the site and publishes it.
