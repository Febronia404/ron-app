<img src="docs/ron-girl.svg" width="100%" alt="The RON mascot, a curly-haired girl in a pink hoodie and cat-ear headphones, ticks items off a checklist while a strip of day cards slides past" />

*She ticks the list off herself, and the day strip keeps moving.*

<p align="center">
  <img src="icon-192.png" alt="RON" width="110">
</p>

<h1 align="center">RON</h1>

<p align="center"><em>A small phone app that keeps my whole day in one place, and works with no internet.</em></p>

<p align="center">Open it: <a href="https://febronia404.github.io/ron-app/"><b>febronia404.github.io/ron-app</b></a></p>

## Why I built it

My tasks were in one place, exams in another, expenses in a third app, and ideas in notes on my phone. Every time I wanted to know what was actually ahead of me that day, I had to open four things.

I made RON so it would be one thing: open it from the home screen, see the day, close it.

## What it does

- **Home**: a doll in the middle that bounces when you tap it, with what's ahead today underneath.
- **Tasks**: tasks with due dates, tick off what's done.
- **Exams**: exams, and the subject each one belongs to.
- **Subjects**: the subjects, each with its exams.
- **Money**: expenses, and the money that comes in and goes out.
- **Ideas**: quick notes and ideas.
- **Interns**: a list of internships and opportunities, and you can add your own.

Everything is saved on the phone itself (localStorage). No server, no account, nothing leaves the device.

It installs to the home screen like any other app, and opens with no internet after the first load.

## Screenshots

![Home](shots/01-home.png)

![Tasks](shots/02-tasks.png)

![Exams](shots/03-exams.png)

![Money](shots/04-money.png)

![Internships](shots/05-internships.png)

## How it's built

One page, with no build step and no framework:

| File | What it does |
| --- | --- |
| `index.html` | every screen in the app, and the doll drawn as inline SVG |
| `app.css` | the look and the colours |
| `app.js` | the logic, saving, and reminders |
| `data/internships.js` | the list of opportunities, edited from one place |
| `manifest.webmanifest` and `sw.js` | installing to the home screen, and working offline |
| `icon-192.png` and `icon-512.png` | the app icon |

The data lives in the browser under keys that start with `ron.v1.`, so clearing the site data clears it.

**On reminders:** they use the Notification API and a service worker, and they work while the app is open or running in the background. If the app is fully closed there is no notification, and when you open it again it shows you what you missed.

## Who's behind it

Second-year AI student. I build small tools for myself instead of waiting for someone else to build them. This is one of them.
