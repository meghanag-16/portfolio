# Meghana G, portfolio

Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber with drei, Framer Motion.
Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:data   # lists open TODOs, finds missing files and banned wording
npm run check        # types, lint, data check and production build
npm run start        # serves the finished build
```

## Changing the content

All text, links and image paths are in `data/portfolioData.ts`. A field set to `undefined` is hidden on the site.

| Files | Folder |
|---|---|
| Portrait | `public/images/profile/` |
| Project pictures | `public/images/projects/<project>/` |
| Certificates and proof (images or PDF) | `public/images/experience/<role>/` |
| Embrione designs | `public/images/embrione-gallery/` |
| Achievement proof | `public/images/achievements/` |
| Course certificates | `public/images/certifications/` |
| Resume | `public/resume/` |
| Demo videos (.mp4) and their posters | `public/videos/` and the folder of the project |
| Static hero picture | `public/images/hero/` |

## Publishing on Vercel

1. Put this folder in a GitHub repository.
2. On vercel.com, sign in with GitHub, choose "Add New", then "Project", and import the repository.
3. Keep the detected Next.js settings and press "Deploy".

Later pushes to the main branch publish by themselves.

## Hero scene

| Device | What is shown |
|---|---|
| Desktop with a mouse | The 3D scene, loaded once the page is idle |
| Phone, tablet or window under 1024 px | The static picture with a "Play in 3D" button |
| Reduced motion, 4 or fewer CPU threads, 2 GB of memory or less, data saver, no WebGL 2 | The static picture |

The rules are in `lib/deviceProfile.ts`.
