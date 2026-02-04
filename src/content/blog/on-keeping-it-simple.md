---
title: "On Keeping It Simple"
date: "2026-01-28"
description: "Why I chose the simplest possible stack for this site — and why that matters."
draft: false
tags: ["writing", "tech"]
---

# On Keeping It Simple

There's a temptation, whenever you sit down to build something for the internet,
to reach for the most powerful tools available. A full-stack framework. A CMS
with a dozen integrations. A design system with hundreds of components.

None of that is necessary here.

## The stack

This site is built with [Astro](https://astro.build), which generates plain
HTML at build time. Blog posts are written in Markdown and live right in the
repository. There's no database, no server to maintain, and no monthly bill.

A simple CMS (Decap) lets me write posts from the browser when I want to — but
under the hood it's still just a Markdown file in a Git repo.

## Why it matters

The simpler the system, the less that can break. The less that can break, the
more likely I am to actually use it. And if I'm actually using it, words get
written.

That's the whole point.
