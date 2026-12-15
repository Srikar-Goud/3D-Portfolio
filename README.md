# Nemuri Srikar Goud | Portfolio

React and Vite portfolio covering full-stack engineering, UI/UX development and AI engineering.

- A cobalt illustration of Charminar on a retro computer links to the sunset scene in Playground. Select the glass sculpture to fracture its surface, or tap the lake for ripples. A cursor light, context labels and a screenshot trail respond to mouse input.
- Scrolling darkens the sunset, moves the silk backdrop and fills the skill icons in browsers supporting CSS view timelines. Gallery controls turn pages. Reduced motion keeps the content accessible without these effects.
- A searchable snapshot of 21 public GitHub repositories, including two empty repositories. Update the list in `src/Archive.jsx` when publishing new projects.
- Four project galleries with screenshot previews, source code and live links.
- Experience, education, coding profiles, résumé and twelve credentials with PDF links.

## Development

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`.
Run `npm run build` to generate the static site in `dist/` and `npm run preview` to test it locally.

Edit portfolio data in `src/data.js`. Screenshots, certificate previews, original PDFs and the résumé live under `public/`. The generated computer illustration lives at `public/charminar.webp`. The landscape and procedural silk texture are stored as `public/dusk.webp` and `public/silk.webp`. Geist, Instrument Serif and IBM Plex Mono are bundled through Fontsource.
