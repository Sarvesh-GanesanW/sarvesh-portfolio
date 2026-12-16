# Sarvesh Ganesan — Portfolio

Personal portfolio site for Sarvesh Ganesan, Lead AI Architect.

Live: **https://sarvesh-ganesanw.github.io/sarvesh-portfolio/**

## The design

A clean, architectural light interface built around mineral alabaster (`#f7f8f7`), deep obsidian ink
(`#111618`), and pine-teal (`#0f5c4e`) accents, using Plus Jakarta Sans for typography and JetBrains
Mono exclusively for terminal output.

1. **Overview & Interactive Platform Architecture** — concise positioning, key production figures,
   and an interactive dark obsidian Groundzero architecture explorer whose subsystems connect
   directly to the deep-dives below.
2. **Systems built at Groundzero** — six production subsystems (Agentic AI analyst, hybrid
   retrieval, Iceberg lakehouse, LLM cost ledger, ontology/lineage/Agent Builder, headroom-scaler
   and MLOps) with a role lens that reorders content and swaps the resume PDF.
3. **Independent builds** — full-width feature bands for the tea commerce ERP / WhatsApp LangGraph
   agent / MCP server topology and the `gz` Rust CLI & terminal UI.
4. **Technical writing** — direct index of engineering deep-dives published on the
   [blog](https://sarvesh-ganesanw.github.io/sarvesh-blog/).
5. **Experience, education, and stack** — career timeline and technical capabilities.
6. **Contact** — direct email with one-click copy, tailored resume download, and links.

## Stack

Static site: hand-written HTML + CSS + vanilla JavaScript. No build step.

- `index.html` — portfolio content and interactive architecture explorer
- `style.css` — single stylesheet with CSS custom property tokens on `:root`
- `script.js` — interactive architecture inspector, role lens reordering, resume PDF switching,
  copy-to-clipboard, active nav tracking, and mobile drawer
- `404.html` — styled fallback page with a link home
- `Sarvesh_Resume.tex` — resume source; `Sarvesh_Resume.pdf` is built from it
- `Sarvesh_Resume_AI.pdf`, `_Data.pdf`, `_Infra.pdf` — role-tailored versions served by the lens
  switcher
- `og-image.png`, `favicon.svg` — social preview and browser identity
- `sitemap.xml`, `robots.txt` — search engine hints

## Local dev

```bash
npm install
npm run serve        # http://localhost:8080
npm run lint         # html + css + js
npm run format       # prettier
```

## Resume

```bash
brew install tectonic
python3 scripts/build_resume.py   # rebuilds all four PDFs; fails if any runs past one page
```

The bullet and project order for each version lives in `scripts/build_resume.py`. The page mirrors
it through `data-order` attributes in `index.html`.

## Role lens links

The role switcher (`Everything`, `AI engineering`, `Data platform`, `Infrastructure`) reorders the
Groundzero systems and independent projects, highlights matching layers in the architecture
explorer, and swaps the resume PDF behind every download link. `?for=ai`, `?for=data`, or
`?for=infra` opens the page tailored for that role, e.g.
`https://sarvesh-ganesanw.github.io/sarvesh-portfolio/?for=ai`.

## Deploy

Pushed to `main` → GitHub Pages publishes automatically at the repository's GitHub Pages URL.

## Contact

- Email: sarveshganesan2002@gmail.com
- LinkedIn: [linkedin.com/in/sarvesh-ganesan09](https://linkedin.com/in/sarvesh-ganesan09)
- GitHub: [github.com/Sarvesh-GanesanW](https://github.com/Sarvesh-GanesanW)
