# DSN website

Official website for **DSN: Dynamic Synthetic Notchland**, migrated from the standalone HTML prototype (`prototype.html`) to Next.js.

**Stack:** Next.js (App Router) · TypeScript · React · Tailwind CSS · Framer Motion · Lucide React

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck
```

Requires Node 20.9 or newer.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js preset is detected automatically; no environment variables are required.
3. Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) so canonical URLs, the sitemap and social tags use your custom domain. Without it, the site uses Vercel's production URL automatically.

## Where things live

| Path | What it is |
| --- | --- |
| `config/site.ts` | Site name, version, edition, nav, and every verified URL (GitHub repo, credits) |
| `config/content.ts` | All page copy: features, install steps, privacy points, FAQ, changelog, demo records |
| `app/globals.css` | Design system ported from the prototype (tokens, buttons, cards, steps, pills) |
| `components/notch/` | The interactive notch demo (`NotchDemo.tsx` + its CSS module) |
| `app/*/page.tsx` | Routes: `/`, `/features`, `/download`, `/docs`, `/changelog`, `/about` |
| `prototype.html` | The original prototype, kept as the visual reference |

## Notes

- Tailwind is loaded without its Preflight reset so the prototype's own base styles stay the source of truth. Tailwind utilities are used on the inner pages.
- The version (`0.2.2`) and the repository URL (which ends in `V0.2.1`) were verified by the product owner and are preserved exactly as the prototype had them.
- Release notes are not invented: add real entries to `releases` in `config/content.ts` and the changelog page renders them.
- Inter is loaded through a Google Fonts `<link>` exactly as in the prototype. It can be switched to `next/font/google` when building on a machine with internet access.
