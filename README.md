# ElevatePR — AI Search Visibility (GEO) & Tech/Business Digital PR

A responsive, multi-page static website for **ElevatePR** (Elevate Outreach Studio), founded by **Hakim Ali**. Built with semantic HTML5, CSS3, vanilla JavaScript, and pinned CDN libraries—designed to run directly by opening `index.html` (`file://`) or from any static web host with zero build step.

## Tech Stack (CDN Pinned)

- **HTML5 & CSS3** (custom design tokens in `assets/css/style.css` using `#05080f`, `#10b981`, `#38bdf8`, and `#a78bfa`)
- **Vanilla JavaScript** (`assets/js/main.js`)
- **Bootstrap `5.3.3`** (grid, utilities, navbar collapse, FAQ accordion)
- **Bootstrap Icons `1.11.3`**
- **AOS `2.3.4`** (scroll reveal animations)
- **GSAP `3.12.5`** + **ScrollTrigger `3.12.5`** (hero entrance animations)
- **Google Fonts** (`Plus Jakarta Sans`)

No Node.js, npm, bundlers, or server-side dependencies are required.

## Project Structure

```text
.
├── index.html            # Home: hero, AI Visibility Monitor demo, services, 4-step process, SEO vs GEO, latest articles, FAQ, CTA
├── about.html            # Founder story (Hakim Ali), values, and editorial standards
├── services.html         # LLM citation seeding, editorial Digital PR, and niche authority
├── blog.html             # 3 Tech/SaaS/GEO briefings with interactive category filter
├── blog-post.html        # Reusable article template (marked with sample text)
├── write-for-us.html     # Contributor guidelines and validated mailto pitch form with fallback
├── contact.html          # Direct email (hakim@elevatepr.co) with copy button, LinkedIn placeholder, short contact form
├── privacy.html          # Simple placeholder privacy policy
├── README.md             # Project documentation
└── assets/
    ├── css/
    │   └── style.css     # Theme variables, glass cards, grid/glow background, responsive & reduced-motion rules
    └── js/
        └── main.js       # GSAP hero, AI monitor typing demo, AOS init, navbar scroll, filter, forms & clipboard helpers
```

## Running Locally

- **Direct File Open:** Double-click `index.html` (or open it in Chrome/Edge/Firefox via `file://`). Header and footer markup live directly in every HTML page, so no `fetch()` or server is needed.
- **Optional Local Server:**
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000/index.html`.

## Key Features

- **Hero AI Visibility Monitor (`index.html`):** Types a simulated buyer query and reveals ChatGPT, Google AI Overviews, and Perplexity rows sequentially, clearly labeled **Illustrative demo**.
- **Accessible Motion:** Animations respect `prefers-reduced-motion: reduce` in both CSS and JavaScript.
- **Mobile-First Responsive Design:** Tested down to `360px` width with a collapsible hamburger navigation menu and zero horizontal overflow.
- **Validated `mailto:` Forms (`write-for-us.html`, `contact.html`):** Client-side validation builds a prefilled `mailto:hakim@elevatepr.co` link and displays a visible fallback panel with the email address, copy buttons, and formatted message preview.
- **SEO & Structured Data:** One `<h1>` per page, linked `<label for>` elements, meta descriptions, Open Graph tags, `Organization` JSON-LD, and `FAQPage` JSON-LD on `index.html`.

## Before Publishing Checklist

1. **LinkedIn URL (`TODO`):** Search for `TODO-hakim-ali` across all `.html` files and replace the placeholder URL with the official LinkedIn profile URL.
2. **Privacy Policy (`privacy.html`):** Review and customize the placeholder policy to match your hosting and legal requirements.
3. **Blog Articles (`blog-post.html`):** Duplicate `blog-post.html` and replace the sample text when publishing full articles.
