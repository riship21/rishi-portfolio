# Rishi Patel — Portfolio Website

A dark, cinematic software-engineering portfolio with a streaming-library-inspired collection of projects. Designed to feel distinctive without imitating another company's branding.

**Tech:** Next.js App Router · React · TypeScript · Tailwind CSS v4 · custom CSS · Vercel-ready

## What's included

- Responsive homepage and mobile navigation
- Featured-project hero and interactive project filters
- Dedicated case-study page for every featured project
- Professional experience, education, research and contact sections
- Links to live projects, GitHub, LinkedIn, published research and an included resume PDF
- Custom SVG-based technical artwork, reduced-motion support and SEO metadata

## 1. Open and run locally in VS Code

Install **Node.js 22 LTS** (or Node.js 20.9+). Then:

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

> Run commands from the project folder (where `package.json` is located). On Windows, open the folder with **File → Open Folder** in VS Code, then use **Terminal → New Terminal**.

### Other commands

```bash
npm run build       # Production build
npm run typecheck   # TypeScript check
npm run lint        # ESLint
```

## 2. Edit your content

The easiest way to customize this portfolio is to edit **`lib/site.ts`**:

- `person` — your name, email, social profiles and resume link
- `projects` — titles, links, technologies and case-study descriptions
- `experience` — roles, companies and dates

The homepage is **`app/page.tsx`**, individual case-study pages are **`app/projects/[slug]/page.tsx`**, and visual styles are in **`app/globals.css`**.

The included resume is at **`public/resume/Rishi_Patel_Resume.pdf`**. Replace it whenever you update your general resume. The website deliberately does **not** display your phone number.

### Notes on accuracy

- OptionSurface uses synthetic datasets, not live market quotes.
- CAIDA/ESCALATE HPC training is distinct from running CAIDA Python scripts on a supercomputer.
- Gait-recognition accuracy is qualified by the specific evaluation setting.
- The security analyzer was a team project; the portfolio describes your own contributions.
- LLM-testing research has a contextual-comparison limitation; see its case study.

## 3. Push to your GitHub account

Create an **empty public repository** named `rishi-portfolio` on your GitHub account. Do **not** initialize it with another README; this project already has one.

From the VS Code terminal in this directory:

```bash
git init
git add .
git commit -m "Build initial developer portfolio"
git branch -M main
git remote add origin https://github.com/riship21/rishi-portfolio.git
git push -u origin main
```

When you make changes later:

```bash
git add .
git commit -m "Improve portfolio projects"
git push
```

## 4. Deploy using Vercel

1. Visit https://vercel.com/new and sign in with GitHub.
2. Import your `rishi-portfolio` repository.
3. Keep the detected **Next.js** settings and deploy.
4. After deployment, add your actual production domain to the `metadataBase` in `app/layout.tsx` (currently omitted intentionally).

Vercel can automatically redeploy when you push changes to `main`.

## Planned improvements

- Add real screenshots from the projects to relevant case studies.
- Add an animated but accessible project preview for OptionSurface.
- Consider a custom domain after the site goes live.
- Collect feedback from a recruiter or peer and make small usability improvements.

## Contact

- [LinkedIn](https://www.linkedin.com/in/rishi-patel-rp21/)
- [GitHub](https://github.com/riship21)
- [Email](mailto:patel.rishi.0921@gmail.com)
