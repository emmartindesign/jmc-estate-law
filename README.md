# JMC Estate Law — Jonathan Crowley

Website for **JMC Estate Law**, the solo estate planning practice of **Jonathan Crowley** serving everyday adults across **Chicagoland, Illinois**.

Built as a fast, zero-dependency static HTML/CSS/JS website with accessible plain-English guides and an on-page article reader.

## Color Palette

Styled strictly with the 5 brand swatches plus white/off-white (and translucent tints of those 5 swatches):
- **Deep Spruce** (`#1E454D`): Headings, primary actions, warm anchor cards, footer
- **Slate Gray** (`#678186`): Calm secondary borders and UI details
- **Sage Mist** (`#CED4D0`): Soft section backdrops and gentle card surfaces
- **Seafoam** (`#7BB4B2`): Warm highlights, badges, portrait accents, and interactive borders
- **Charcoal** (`#29313A`): High-contrast body copy

## Project Structure

- `index.html` — Main landing page (Hero + Jonathan's headshot, 5 Common Myths, Core Estate Planning Services, Meet Jonathan & How It Works, Plain-English Guides + Reader Modal, Contact Form)
- `privacy.html` — Solo practice privacy policy
- `css/variables.css` — Color tokens, typography (`Lora` + `Plus Jakarta Sans`), spacing, and rounded geometry
- `css/style.css` — Full responsive layout, modal, and mobile drawer styles
- `js/main.js` — Mobile drawer, article loader + accessible reader modal, and contact form validation
- `data/articles.json` — Plain-English guides displayed in the Articles section
- `assets/jonathan-crowley.jpg` — Jonathan Crowley's headshot

## How to Preview Locally

1. **Direct File Open**: Double-click `index.html` to open it in any browser (static fallback cards and the article reader modal work offline too).
2. **Local Web Server** (recommended to test dynamic loading from `data/articles.json`):
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Updating Contact Details & Articles

- **Contact Info**: Update placeholder phone `(555) 849-2020` and email `contact@jmcestatelaw.com` in `index.html` and `privacy.html` when ready for launch.
- **Articles**: Edit `data/articles.json` (and optionally mirror updates in `FALLBACK_ARTICLES` inside `js/main.js` for offline `file://` preview).
- **Search Engine Indexing**: Remove the `noindex` meta tag from `index.html` / `privacy.html` and update `robots.txt` when moving from draft to public launch.
