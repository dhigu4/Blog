Absolutely — here’s a planning document you can paste into **Claude Code** as your “project spec.” It’s written so Claude can execute it step-by-step and leave you with a working site + a simple blog editor.

---

## Planning Document: No-Cost Static Website + Blog + Simple Editor (Claude Code Build)

### 0) Goal

Create a **static website** with multiple pages and a **blog**, hosted for **$0 ongoing cost**, with a **hands-off writing experience** via a simple browser editor (CMS). Use **Astro** for the site and **Decap CMS** (formerly Netlify CMS) for the editor, deployed on **Netlify free tier**.

### 1) Constraints

* User does **not code**
* Must be:

  * **Free hosting** (no monthly fees)
  * **Simple blog editing UI** (browser editor, not hand-editing files)
  * Easy to maintain
* OK to use:

  * GitHub (free)
  * Netlify free tier (free)
* Optional:

  * Custom domain is nice but not required (can remain free via `*.netlify.app`)

### 2) Tech Stack Decisions

* Framework: **Astro**
* Content: **Markdown** blog posts stored in repo
* CMS/editor: **Decap CMS**
* Hosting: **Netlify**
* Auth for CMS: **Netlify Identity + Git Gateway**
* Styling: keep simple (Astro + minimal CSS; no complicated design system)

### 3) Site Structure (Pages + Routes)

Create these pages:

* `/` Home
* `/about` About
* `/contact` Contact (simple page; optionally includes a mailto link; no backend form required)
* `/blog` Blog index (lists posts newest-first)
* `/blog/[slug]` Blog post template page
  CMS admin:
* `/admin` (Decap CMS admin UI)

Navigation:

* Top nav linking to Home / About / Blog / Contact
  Footer:
* Basic footer with copyright + optional links

### 4) Blog Content Model

Use Astro Content Collections (preferred) or a simple Markdown loader.

Each post should have frontmatter fields:

* `title` (string)
* `date` (ISO date)
* `description` (string)
* `draft` (boolean, optional)
* `tags` (array of strings, optional)

File location:

* `src/content/blog/<slug>.md`

Blog index behavior:

* Sort by `date` descending
* Show title, date, description
* Click-through to post page

Post page behavior:

* Title, date, body, optional tags
* Basic SEO meta tags

### 5) Decap CMS Setup Requirements

Create Decap CMS files:

* `public/admin/index.html`
* `public/admin/config.yml`

CMS should:

* Allow creating/editing blog posts via UI
* Write posts into: `src/content/blog`
* Use Markdown format
* Expose fields: title, date, description, draft, tags, body

Auth:

* Use Netlify Identity + Git Gateway
* Configure Decap backend for Git Gateway:

  * `backend: name: git-gateway`
  * `branch: main`

Media:

* Upload images to: `public/uploads`
* Reference in markdown

### 6) Netlify Deployment Requirements

Include a `netlify.toml` with:

* Build command (e.g. `npm run build`)
* Publish directory (`dist` for Astro)

Also add:

* `_redirects` if needed for SPA routes (Astro usually fine without, but `/admin` should work)
* Ensure `/admin` loads properly after deploy

### 7) Deliverables Claude Code Must Produce

Claude Code should:

1. Scaffold a new Astro project
2. Implement all pages and layout components
3. Implement blog collection + templates
4. Add Decap CMS admin + config
5. Add Netlify configuration (`netlify.toml`)
6. Add a clear `README.md` with:

   * Local run steps
   * GitHub push steps
   * Netlify deploy steps (click-by-click)
   * Enabling Identity + Git Gateway
   * Creating first admin user
   * Writing and publishing blog posts
7. Ensure everything builds successfully locally

### 8) Acceptance Checklist (Definition of Done)

* `npm install` then `npm run dev` launches site locally
* Home/About/Contact pages render and navigation works
* `/blog` shows list of posts
* Clicking a post opens `/blog/<slug>`
* `/admin` loads the CMS UI locally and after deploy
* After enabling Netlify Identity + Git Gateway, I can:

  * log into `/admin`
  * create a post
  * publish it
  * see it appear on `/blog`

### 9) Step-by-Step Tasks for Claude Code (Execute These)

**Task A — Initialize**

* Create Astro project in current folder
* Use standard recommended template (minimal)
* Install dependencies
* Verify dev server runs

**Task B — Layout + Pages**

* Create reusable layout with header/nav/footer
* Create pages: Home, About, Contact
* Make styling clean, readable, responsive

**Task C — Blog**

* Set up Astro Content Collection for blog
* Create blog index page `/blog`
* Create blog post route `/blog/[slug]`
* Add 2 sample posts in `src/content/blog/`

**Task D — CMS**

* Add Decap CMS at `public/admin`
* Write `config.yml` matching blog content model
* Ensure path and slugs work correctly

**Task E — Netlify**

* Add `netlify.toml`
* Ensure build outputs to `dist`
* Confirm `/admin` works after build

**Task F — README**

* Write beginner-friendly instructions for:

  * Installing Node
  * Running locally
  * Creating GitHub repo + pushing
  * Netlify deploy
  * Turning on Identity + Git Gateway
  * Inviting user / setting password
  * Using `/admin` editor

**Task G — Final verification**

* Run tests/build commands:

  * `npm run build`
  * `npm run preview`
* Fix any routing/CMS config issues
* Confirm no broken links

### 10) Notes / Preferences

* Keep everything minimal and understandable
* Avoid overly complex tooling
* Prefer plain CSS or very light styling
* No paid services required
* If any step requires a choice, pick the option that minimizes future maintenance

---

### Copy/Paste Command for Claude Code (Optional “Do It Now” Prompt)

Paste this after the planning doc if you want Claude to start immediately:

“Use the planning document above as the spec. Implement the full project end-to-end in this folder. Make incremental commits with clear messages. At the end, summarize what you built, how to run locally, and exactly how to deploy to Netlify and enable the CMS.”

---

If you want, tell me **what your site is for** (personal blog, business, portfolio, etc.) and your preferred vibe (clean/minimal, playful, bold), and I’ll tweak the page copy + structure in this plan so Claude generates something that matches you right away.
