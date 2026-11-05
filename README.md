<p align="center">
  <img src="probe%20logo.png" alt="Probe logo" width="80">
</p>

<h1 align="center">Probe — Pitch Site (v1)</h1>

<p align="center">
  The first landing page and pitch site for <strong>Probe</strong>, a developer-first browser with AI.<br>
  The current site lives in <a href="https://github.com/sogoyalz/get-probe">get-probe</a>.
</p>

## What it is

An early, animation-heavy pitch site for Probe. It walks through the product story:

- **Hero** with an interactive workflow demo (ticket → plan → code → review)
- **Problem / solution** and market opportunity sections
- **Features, Memory Web, and asset showcase**
- **Design system and motion modes**, with full support for `prefers-reduced-motion`
- **Pricing, vision, and call to action**

## Tech stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS 3

The repo also has a standalone static version in `index.html`, `styles.css`, and `script.js`.

## Run it locally

```bash
git clone https://github.com/sogoyalz/Webbb.git
cd Webbb
npm install
npm run dev     # http://localhost:3000
```

To view the static version instead, open `index.html` in a browser.

## Project structure

```
app/          # Next.js app (layout, page, global styles)
components/   # page sections (Hero, Features, Pricing, ...)
hooks/        # usePrefersReducedMotion
index.html    # static version
```
