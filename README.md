# Anyamp Site

The landing page of [Anyamp](https://github.com/brunocalou/Anyamp), live at https://anyamp.brunocalou.com.
SvelteKit, prerendered to a static site (`adapter-static`), styled with Tailwind 4 and built with
[UI SDK](https://ui-sdk.dev) (`@ui-sdk/svelte`) for the downloads menu, the skins tabs and the FAQ.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # the static site in build/
npm run preview    # serve build/
npm run check      # types
```

- **Downloads** point at stable names in the releases bucket (`downloads/` on anyamp-updates.brunocalou.com), which
  Anyamp's `scripts/release.sh` refreshes with each release. The version shown is read from `latest.json` when the site
  is built (`src/routes/+page.server.ts`).
- **Donations:** set `STRIPE_URL` in `src/lib/site.ts` to the Stripe Payment Link.
- **Images:** `scripts/images.sh` makes the AVIF and PNG images in `static/img/` from the screenshots in `assets-src/`
  (ImageMagick, avifenc and ffmpeg from Homebrew).
- **Skins** in `static/skins/` belong to their authors.

Deployed by Cloudflare Pages from `main`: build command `npm run build`, output directory `build`.

## License

The site © 2026 Bruno Calou, under [CC BY-NC-SA 4.0](LICENSE)
(Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International): use, share and change it with credit, not
for commercial purposes, and share what you make from it under this same license.

Not covered, each under its own terms: the skins in `static/skins/`, which belong to their authors, the Inter font in
`static/fonts/` (SIL Open Font License 1.1) and the packages the site is built with.
