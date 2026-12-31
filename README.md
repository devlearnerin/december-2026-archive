# December 2026 Archive

**December 2026 — the month a side project became real.**

An interactive archive of December 2026: building [DevLearner](https://devlearner.co.in/?utm_source=devto&utm_medium=challenge&utm_campaign=newyearchallenge),
a personal roadmap tool for developers learning AI, in 3–5 hours a week alongside a full-time job in Pune.

Built for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30).
Development started during the contest period (31 December 2026). DevLearner itself is the centrepiece
this page archives — it is not the entry.

- **Demo:** https://devlearnerin.github.io/december-2026-archive/ _(live once GitHub Pages is enabled: repo Settings → Pages → Deploy from branch `main`, folder `/ (root)`)_
- **Code:** https://github.com/devlearnerin/december-2026-archive
- **Submission post:** _(link added after publishing on dev.to, target 11–12 January 2027)_

## What's on the page

- Honest stat counters: 120+ PRs merged · 9 pages indexed · 25 stranger visitors on 30 Dec · ~₹1,100 total spend · 8 brand profiles · 1 article published
- A filterable timeline (All / Built / Learned / Shipped) of 18 real December milestones
- "A letter from 2026" — pre-generated at build time with AI assistance from the archive data (see below)
- What 2027 holds: public announcement 19–22 January, retention first, AWS CLF-C02 in March

## How it's built

Plain static HTML/CSS/JS. No build step, no framework, no backend, no accounts.
Timeline cards live in the HTML itself, so the archive is fully readable even if JavaScript fails;
JS only adds filtering and count-up animation (which respects `prefers-reduced-motion`).
Deployed on GitHub Pages. Total cost: ₹0.

## The letter, and why there's no API key here

The letter was **pre-generated at build time** from the timeline data on this page, then committed
as plain text. It is deliberately not generated live in the visitor's browser: a static site has
no backend, and embedding an AI API key in public page code would leak it to anyone who views
source — exactly what Google's own key-security guidance warns against.

Prompt used (run once at build time; regenerate in Google AI Studio before publishing if you want
the letter to be a fresh Gemini output):

> You are writing a short letter from "December 2026" to the developer who lived it. Use only
> these facts: working developer in Pune, 3–5 hrs/week, shipped DevLearner (personal AI roadmap
> tool), 120+ PRs, 9 pages indexed, 25 stranger visitors on 30 Dec, ~₹1,100 spend, 8 brand
> profiles, announcement planned 19–22 Jan 2027, AWS CLF-C02 target March 2027. Voice: honest,
> specific, no hype, no "job-ready in 30 days". End with: "Your route, not everyone's roadmap."

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Licence

All rights reserved. Visible for reference and evaluation as a challenge entry.
