<img src="assets/icon.svg" width="64" height="64" alt="">

# book

A Next.js app with a single empty book — your original `Bookshelf`
component, used as-is (SRC logos and back-cover text removed), holding one
blank book on a black background: a title set in the Harry Potter font and
centered on the cover, no author, and 10 empty pages.

## Screenshot

The book opened on its first page — the title page (not the cover):

![Opened book showing the title page with “Book Title” set in the Harry Potter font](assets/title-page.png)

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Point at the book and it rises; click it and it comes off the shelf and
opens on the desk. Turn pages by dragging a page corner, clicking a page,
or using the arrow keys. Shut the book with `Esc` or by clicking outside
it and it flies back to the shelf.

## Making it yours

- **Title / look / pages** — edit the `emptyBook` in
  [`src/app/page.tsx`](src/app/page.tsx): `title` (shown on the cover and
  title page in the Harry Potter font), `cloth` / `foil` colours,
  `height` / `width`, and `content` (currently 10 empty page columns —
  put your own page markup there).
- **Book mechanics** — [`src/components/bookshelf.tsx`](src/components/bookshelf.tsx):
  your original component, with only the SRC logos and back-cover text
  removed and the cover title centered.

## Files

| File | Purpose |
| --- | --- |
| `src/components/bookshelf.tsx` | Your original `Bookshelf` component (logos/back text removed, cover title centered) |
| `src/app/page.tsx` | Home page — renders one empty `ShelfBook` titled “Book Title” with 10 blank pages |
| `assets/title-page.png` | Screenshot above — the opened book's title page |
| `public/assets/hero/texture.webp` | Parchment texture referenced by the component |
| `public/fonts/harry-potter.woff` | Harry Potter typeface, loaded via `@font-face` in `globals.css` (the `font-harry` class) |
| `src/app/layout.tsx` | Fonts (book serif, script) |
| `src/app/globals.css` | Tailwind theme colours + font aliases |

No supervisors section, no logo, and no text on the back cover — just the
book, its title, and its blank pages.
