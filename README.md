# alanjohn portfolio

Personal portfolio of Alan John: software and ML engineer, CS at Stony Brook University.

Built with Next.js (App Router), React 19, Tailwind CSS 4 and TypeScript, with no UI libraries.
The design is a black and red Swiss layout set in Archivo (wide cuts for headings). The only
components are the screenshot gallery and the SurveiLens pipeline diagram in `app/components/`.

## Editing content

All copy lives in `app/data.ts` (projects, experience, awards, stats). Project media goes in
`public/projects/<slug>/` and is referenced from each project's `media` field:

- `gallery`: several screenshots with a switcher
- `video`: autoplaying muted loop (MP4) with a poster
- `youtube`: thumbnail that links to the video
- `image`: a single image
- `pipeline`: the drawn SurveiLens pipeline diagram (or set `diagram: true` to show it under the media)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run lint
```
