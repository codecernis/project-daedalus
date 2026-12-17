# Project Daedalus

My personal portfolio website. Named after the Greek craftsman who built the labyrinth — because building a website from scratch with zero prior CSS or JavaScript experience felt about as straightforward as escaping one.

## What Is This

A single-page portfolio site built with vanilla HTML, CSS, and JavaScript. No frameworks. No build tools. No npm install. No Stack Overflow tabs open (okay, maybe one). Just three files and stubbornness.

I built this to have a place on the internet that isn't LinkedIn, and to actually learn web development instead of just listing it on my resume and hoping nobody asks follow-up questions.

## Features

**The Essentials**
- Catppuccin Mocha & Latte theming — dark and light mode toggle because I have taste and indecisiveness
- JetBrains Mono everywhere because monospace fonts make everything look like you know what you're doing
- Fully responsive — looks good on desktop, tablet, and whatever phone you're doom-scrolling on
- Frosted glass navbar that shrinks when you scroll, because subtlety is a personality trait

**The Interactive Bits**
- A star field across the entire site that drifts as you scroll, because the planets needed somewhere to live
- Solar system experience section — the first thing you see. Each job is a planet orbiting the sun, and scrolling flies you into the flight log
- A spaceship that flies between planets when you click them, complete with engine flames and a trail
- PETRONAS, UOB and Averis get orbit rings and moons because they were the real gigs, not internships
- 3D tilt effect on project cards and experience card — they follow your cursor like they're watching you
- Text scramble effect — hover over project titles and tech tags and watch them decode like classified files
- Typing animation on the hero tagline because the page felt too quiet without it

**The Polish**
- Scroll-triggered reveal animations — sections fade in as you reach them instead of all loading at once
- Active nav highlighting — the current section lights up so you know where you are
- Scroll progress bar — thin line at the top showing how far you've scrolled
- Back to top button — appears when you scroll down, does exactly what you think
- Brand-accurate planet colors — mSix, MISHU, PETRONAS, and UOB are their actual company colors
- Experience card border changes color to match whichever planet you've selected

**The Secret**
- Type a certain word on your keyboard and find out. I'm not telling you what it is. That defeats the purpose.

## Tech Stack

- HTML
- CSS
- JavaScript
- Canvas API (three of them — one for the stars, two for the solar system, so planets can pass behind my name)
- JetBrains Mono
- Catppuccin colour palette (Mocha + Latte)
- GitHub Pages
- Zero dependencies
- Zero frameworks
- Zero regrets (mostly)

## Why "Daedalus"

I name my projects after Greek mythology. Project Argus is my trading algorithm. This is the portfolio that holds everything together — the labyrinth, if you will. Except hopefully people can find their way around this one.

## Project Structure

```
project-daedalus/
├── index.html      ← the skeleton
├── styles.css      ← the skin (dark and light variants)
├── js/             ← the muscles (one file per interactive thing)
├── tests/          ← the paranoia (node --test)
├── docs/           ← the plans
├── Photos/
│   └── profile.jpg ← the face
└── README.md       ← you are here
```

To preview it, run `python3 -m http.server` in this folder and open `http://localhost:8000`. Double-clicking `index.html` only shows the skeleton.

To add a job, copy a `<li class="job">` block in `index.html`. It gets its own planet.

## What I Learned

This was my first real web project. I went in knowing what `<h1>` does and came out knowing what `requestAnimationFrame`, `IntersectionObserver`, `canvas.getContext('2d')`, CSS Grid, Flexbox, media queries, and `Math.atan2` do. I also learned that `z-index` is a lifestyle, not a property.

Every line was written by hand with guidance from Claude. No templates were copied. No code was generated and blindly pasted. If something looks wrong, it's my fault and I probably already know about it.

## Built With

Patience, Claude, too many typos, and a mass of debugging sessions at questionable hours.

## Author

**Kyle Chong**
- [GitHub](https://github.com/codecernis)
- [LinkedIn](https://linkedin.com/in/chongkyle7114)
