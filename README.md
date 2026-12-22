# ESPACIO — Landing Page (Astro Framework)

Official landing page for **ESPACIO**, a web platform for space management and rental built with a static frontend (Amazon S3), a Java 21 / Spring Boot backend, and polyglot databases orchestrated with Docker Compose on AWS (EC2, ALB, IAM, VPC).

Developed by **Group 5** for the **Web Programming (SI7-001)** course at Universidad Central del Ecuador (Seventh Semester, 2026–2027).

## Requirements

- **Node.js** LTS (v22+ recommended)
- **npm** (included with Node.js)

## Installation

```bash
npm install
```

## Development & Build Commands

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the local development server (`localhost:4321`) |
| `npm run build` | Builds the production static site into `./dist/` |
| `npm run preview` | Previews the production build locally |

## Deployment

- **Platform:** `[PENDING: Fernando Santiago Lincango Callatasig — Cloud platform]`
- **Public URL:** `[PENDING: Fernando Santiago Lincango Callatasig — Final deployed URL]`
- **Lighthouse Score:** `[PENDING: Fernando Santiago Lincango Callatasig — >= 90/100 verification]`

## Current Technologies

- **Astro** (HTML-first static site framework, zero JS by default)
- **TypeScript** (`astro/tsconfigs/strict`)
- **Native Modern CSS** (CSS custom properties, Grid/Flexbox, system font stack)

## Project Structure

```text
espacio-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── Hero.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Group 5 Distribution & Git Workflow

Each member works on a dedicated feature branch (`feat/<member>-<section>`) and merges into `main` via Pull Request.

| Member | Code Ownership | Report Ownership |
| :--- | :--- | :--- |
| **Ioshua Gabriel Rosero Montaño** | Base Astro scaffold, `BaseLayout.astro`, `global.css`, `Header.astro`, `Hero.astro`, `Footer.astro`, `index.astro`, `README.md` | Cover, Members, Intro, Objectives, Section 4.1, Distribution, Partial Conclusions/Recs, Refs 4.1 |
| **Sebastián Ismael Escuntar Magno** | `#acerca`, `#problematica`, `#propuesta-valor` | Sections 4.2, 7 (Architecture), 8 (Components) |
| **Brayann Rodrigo Sango Pilapaña** | UI integration, interactive island (`client:*`), `#caracteristicas`, `#beneficios` | Sections 4.3, 9 (Evidences), 8 (Island) |
| **Jhostin Anderson Molina Panchi** | `#tecnologias`, `#demostracion` (`astro:assets`), `#equipo`, `#cta` | Section 4.4 Block A, Section 6 (Landing), Section 16 (Appendices) |
| **Fernando Santiago Lincango Callatasig** | Lighthouse >= 90/100 audit, public deployment, final URL in `README.md` | Section 4.4 Block B, Section 10 (Lighthouse), Section 11 (Deployment), Final Assembly |
