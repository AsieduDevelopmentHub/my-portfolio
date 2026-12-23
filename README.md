# Personal portfolio

Built with Next.js, React, TypeScript, and Tailwind CSS.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Run `pnpm build` for a production build and `pnpm typecheck` to check types.

## Cloudflare Pages

Select the **Next.js (Static HTML Export)** framework preset in Cloudflare Pages and use:

- Build command: `pnpm build`
- Build output directory: `out`

Pages sets `CF_PAGES=1` automatically, enabling the static export. Local builds keep the normal Next.js server output. To test the Pages build locally in PowerShell, run `$env:CF_PAGES="1"; pnpm build; Remove-Item Env:\CF_PAGES` and serve the generated `out` directory with a static file server. Static exports cannot use Next.js features that require a server.

The portfolio content and images are based on the initial mockup; placeholder links, contact details, and project information should be updated before publishing.

The telecom image is cropped from the supplied mockup and should be replaced with a higher-resolution project image. Other project and article photos are from Unsplash. DM Sans and Playfair Display are distributed under the licenses in `public/fonts`.

Entrance and scroll-reveal animations respect the visitor's reduced-motion preference. Content remains visible if JavaScript or IntersectionObserver is unavailable.
