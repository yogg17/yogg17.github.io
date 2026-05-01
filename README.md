# Personal Portfolio

Static personal portfolio site for Yogeshwar G, an R&D Software Engineer focused on backend architecture, telecom orchestration, intelligent automation, and applied AI systems.

## Overview

This project is a single-page portfolio built with HTML, CSS, vanilla JavaScript, and Bootstrap. It presents professional background, selected engineering projects, research work, and external profile links in a clean, Google-inspired interface.

## Highlights

- Google-style visual system using Google Sans, neutral surfaces, rounded cards, and understated motion.
- Sticky top navigation with direct links to Background, Projects, and Research sections.
- Hero section with professional summary and outbound links to GitHub, LinkedIn, LeetCode, and Google Scholar.
- Experience-focused background section covering Nokia work, internship history, education, and award recognition.
- Project showcase featuring orchestration, RAG, and developer tooling work.
- Research section for patents and IEEE publication entries.
- Floating scroll-to-top action button powered by a lightweight JavaScript interaction.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 5.3
- Google Fonts

## Project Structure

```text
.
|-- index.html
|-- README.md
`-- static/
	|-- script.js
	|-- style.css
	`-- resources/
```

## Getting Started

This is a static website, so there is no build step or package installation.

### Run Locally

Option 1: Open `index.html` directly in a browser.

Option 2: Serve the folder with a simple local HTTP server.

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Customization

- Update profile copy, experience, project entries, and research items in `index.html`.
- Adjust colors, spacing, typography, and component styling in `static/style.css`.
- Modify interactive behavior, such as the scroll-to-top button, in `static/script.js`.
- Replace images and icons in `static/resources/` as needed.

## Deployment

Because the site is fully static, it can be deployed to any static hosting provider, including GitHub Pages, Netlify, Vercel, Firebase Hosting, or an internal web server.

## Browser Support

The site targets modern desktop and mobile browsers with support for:

- CSS custom properties
- Bootstrap 5
- ES6 JavaScript

## Credits

- Design direction inspired by Google's product visual language.
- Portfolio content and engineering work by Yogeshwar G.
- UI framework provided by Bootstrap.
