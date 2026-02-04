# My Blog

A simple personal blog built with [Astro](https://astro.build) and managed with
[Decap CMS](https://decapcms.org). Hosted for free on Netlify.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Running Locally](#2-running-locally)
3. [Push to GitHub](#3-push-to-github)
4. [Deploy to Netlify](#4-deploy-to-netlify)
5. [Enable the CMS](#5-enable-the-cms)
6. [Writing Your First Post](#6-writing-your-first-post)
7. [Project Structure](#7-project-structure)

---

## 1. Prerequisites

You need **Node.js** installed on your computer (version 18 or later).

- **Windows / macOS / Linux:** Go to [https://nodejs.org](https://nodejs.org),
  click the big green "Download" button, and run the installer. Accept all
  defaults.

Verify it worked by opening a terminal (Terminal on Mac, PowerShell or Command
Prompt on Windows) and typing:

```sh
node --version
```

You should see something like `v20.x.x`. If so, you're good.

---

## 2. Running Locally

Open a terminal and navigate to this project folder, then run:

```sh
npm install
```

This downloads everything the site needs. Do this once, and again any time
someone updates `package.json`.

Start the local development server:

```sh
npm run dev
```

Open your browser and go to **http://localhost:4321** — you'll see the site.

To stop the server, press `Ctrl + C` in the terminal.

### Other useful commands

| Command            | What it does                                      |
|--------------------|---------------------------------------------------|
| `npm run build`    | Builds the production site into the `dist/` folder |
| `npm run preview`  | Previews the production build locally             |

---

## 3. Push to GitHub

If you haven't already, create a free account at [https://github.com](https://github.com).

1. On GitHub, click **New repository**. Give it any name (e.g. `my-blog`).
   Leave all the other options at their defaults. Click **Create repository**.
2. GitHub will show you a page with setup instructions. You need the URL — it
   looks like `https://github.com/YOUR-USERNAME/my-blog.git`. Copy it.
3. Open a terminal in your project folder and run these commands one at a time,
   replacing the URL with yours:

```sh
git add .
git commit -m "Initial blog setup"
git remote add origin https://github.com/YOUR-USERNAME/my-blog.git
git branch -M main
git push -u origin main
```

Your code is now on GitHub.

---

## 4. Deploy to Netlify

1. Go to [https://app.netlify.com](https://app.netlify.com) and create a free
   account (you can sign up with your GitHub account — that's the easiest path).
2. Click **Add a site**, then **Import an existing project**.
3. Choose **GitHub** as your provider and authorize Netlify to access your
   repositories.
4. Select your `my-blog` repository.
5. Netlify will auto-detect the build settings. Verify they look like this:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy site**.

After a moment Netlify will give you a URL like `https://your-site-name.netlify.app`.
Open it — your blog is live.

---

## 5. Enable the CMS

The blog editor lives at `/admin` on your site. To make it work, you need to
turn on two Netlify features: **Identity** and **Git Gateway**.

### 5a. Enable Identity

1. In your Netlify dashboard, click on your site.
2. In the left sidebar, click **Site configuration**.
3. Click **Identity** (or search for it).
4. Click **Enable Identity**.

### 5b. Enable Git Gateway

1. Still in **Site configuration**, click **Git Gateway**.
2. Click **Enable Git Gateway**.

### 5c. Invite Yourself as an Admin

1. Go back to **Identity**.
2. Click **Invite users**.
3. Enter your own email address and click **Invite**.
4. Check your email — you'll get a link to set a password. Click it, set a
   password, and you're set.

---

## 6. Writing Your First Post

1. Go to `https://your-site-name.netlify.app/admin` in your browser.
2. Log in with the email and password you just created.
3. You'll see the Decap CMS dashboard. Click **Blog Posts** in the left sidebar.
4. Click the **New Blog Post** button (or similar).
5. Fill in:
   - **Title** — the title of your post
   - **Date** — when you want it to appear (defaults to now)
   - **Description** — a short summary (used on the blog index page)
   - **Draft** — leave unchecked to publish immediately; check it to save as a
     draft
   - **Tags** — optional labels (e.g. "writing", "tech")
   - **Body** — the main content of your post, written in Markdown
6. Click **Publish** (top-right). After a few seconds, Netlify rebuilds the site
   and your new post appears on the blog.

> **Tip:** If you want to edit a post later, just go back to `/admin`, click
> **Blog Posts**, find your post, and edit it. Click **Publish** again to save.

---

## 7. Project Structure

```
/
├── public/
│   ├── admin/
│   │   ├── config.yml        ← CMS configuration
│   │   └── index.html        ← CMS entry point
│   ├── uploads/              ← images uploaded via CMS land here
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── Layout.astro      ← shared page layout (header, nav, footer)
│   ├── pages/
│   │   ├── index.astro       ← Home page
│   │   ├── about.astro       ← About page
│   │   ├── contact.astro     ← Contact page
│   │   └── blog/
│   │       ├── index.astro   ← Blog listing (newest first)
│   │       └── [slug].astro  ← Individual post page
│   ├── content/
│   │   └── blog/             ← Markdown files for each post
│   └── content.config.ts     ← blog post schema (title, date, tags, etc.)
├── netlify.toml              ← Netlify build config
├── package.json
└── README.md                 ← this file
```
