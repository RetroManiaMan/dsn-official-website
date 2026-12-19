# DSN-Notchland

**The official website for DSN — Dynamic Synthetic Notchland.**

DSN is a browser extension built around a compact, interactive notch that brings media controls, search, commands, and Focus Mode into one convenient interface. This repository contains the source code for the DSN-Notchland website: its public home, product information, download guidance, documentation, changelog, and project credits.

> **The notch is the doorway. Notchland is the environment.**

## Website preview

<!--
  Add a screenshot of the live DSN-Notchland website at:
  public/images/website-preview.png
  Then remove this comment if you no longer need the reminder.
-->

![DSN-Notchland website preview](<img width="1407" height="798" alt="Screenshot 2026-12-17 at 8 18 20 PM" src="https://github.com/user-attachments/assets/b3366351-2cd7-4cb4-8019-df721099c514" />)

## Website

- **Website repository:** [RetroManiaMan/dsn-official-website](https://github.com/RetroManiaMan/dsn-official-website)
- **DSN extension source:** [DynamicSyntheticNotchland](https://github.com/RetroManiaMan/DynamicSyntheticNotchland-V0.2.1)
- **Current extension version shown on the website:** `0.2.2` — Personal edition

The website's extension download link and product metadata are maintained centrally in `config/site.ts`.

## What's included

The website is organized into six main routes:

| Route | Purpose |
| --- | --- |
| `/` | Homepage and interactive notch preview |
| `/features` | Overview of DSN features |
| `/download` | Link to the extension project and installation steps |
| `/docs` | Getting started, commands, privacy information, and FAQ |
| `/changelog` | Published release information |
| `/about` | Project details, credits, and source links |

### Interactive notch preview

The homepage includes an interactive demonstration with idle, media, and expanded states. Visitors can switch between sample tracks to preview the demo's artwork accents and player presentation. The preview is a website demonstration; it is not connected to a visitor's browser tabs or music services.

## Technology

- [Next.js](https://nextjs.org/) 16 — App Router and website framework
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Framer Motion](https://motion.dev/) — interface animation
- [Lucide React](https://lucide.dev/) — icons

## Run locally

### Requirements

- Node.js `20.9.0` or newer
- npm
- Git

### Setup

Clone the repository and install the dependencies:

```bash
git clone https://github.com/RetroManiaMan/dsn-official-website.git
cd dsn-official-website
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run typecheck` | Runs the TypeScript compiler without emitting files |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build locally |

To test the production build locally:

```bash
npm run build
npm run start
```

## Project structure

```text
.
├── app/
│   ├── about/
│   ├── changelog/
│   ├── docs/
│   ├── download/
│   ├── features/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── icon.svg
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── notch/
│   │   ├── NotchDemo.tsx
│   │   └── NotchDemo.module.css
│   └── ... shared website components
├── config/
│   ├── content.ts
│   └── site.ts
├── lib/
│   └── ... shared utilities and metadata
├── public/
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

### Where to make changes

| File or directory | Responsibility |
| --- | --- |
| `config/site.ts` | Site name, tagline, version, navigation, canonical site URL, and external links |
| `config/content.ts` | Feature descriptions, installation steps, privacy points, FAQ, demo records, and changelog entries |
| `app/globals.css` | Global styles and visual design tokens |
| `components/` | Shared interface components |
| `components/notch/` | Interactive notch preview and its styles |
| `app/*/page.tsx` | Individual website routes |
| `app/layout.tsx` | Shared page layout and site-wide metadata |

Most product copy should be updated in `config/content.ts` rather than duplicated across page components.

## Configuration

The site works without environment variables in local development or on Vercel.

An optional variable can be used to set the canonical public URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

When this variable is not set, the site uses Vercel's production URL when available and falls back to `http://localhost:3000` during local development. Set the variable in Vercel only when you need to explicitly define the canonical site URL, such as after connecting a custom domain.

Do not commit secrets or local environment files.

## Deployment

The project is configured for deployment on [Vercel](https://vercel.com/) using the Next.js framework preset.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project**.
3. Import `RetroManiaMan/dsn-official-website`.
4. Keep the framework preset as **Next.js** and the root directory as `./`.
5. Use `npm ci` for installation and `npm run build` for the build command, or leave Vercel's compatible Next.js defaults.
6. Deploy.

No environment variables are required for the standard deployment. Pushes to the connected production branch can trigger new deployments automatically.

## Updating website content

- **Site name, tagline, version, navigation, and links:** edit `config/site.ts`.
- **Feature copy and FAQ:** edit `config/content.ts`.
- **Installation instructions:** update the install content in `config/content.ts`.
- **Changelog:** add verified release information to the `releases` array in `config/content.ts`. Do not publish speculative or unreleased changes as completed release notes.
- **New pages:** add a route under `app/` and update navigation or metadata where appropriate.

Keep product claims accurate and consistent with the current DSN extension release. The website's interactive preview uses sample content and should not be described as a live media integration.

## Design direction

DSN-Notchland uses a dark, minimal interface with a vivid lime accent, restrained glass-like surfaces, rounded geometry, and motion that supports rather than distracts from the content. The website should feel like part of the DSN ecosystem: focused, responsive, and unmistakably its own product.

When making design changes, preserve:

- Responsive layouts across desktop and mobile.
- Keyboard accessibility and meaningful labels for interactive controls.
- Clear contrast and readable typography.
- Consistent navigation and working internal and external links.
- The distinction between the website's interactive preview and the actual browser extension.

## Credits

DSN is created by **RetroManiaMan**. The project acknowledges **Akshar Srijan**, creator of Glance, as a source of inspiration. Claude and ChatGPT assisted with development and review.

The website's About page displays the project information and configured credits.

## License

No license is declared in this repository at this time. Unless a license is added, do not assume that the source code may be redistributed, modified, or reused under an open-source license.
