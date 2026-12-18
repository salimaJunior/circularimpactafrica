# Circular Impact Africa website

Static site, no build step. Open `index.html` in a browser, or use the VS Code "Live Server" extension.

## Pages (edit each file directly)
- `index.html`        Home
- `about.html`        About
- `solutions.html`    Solutions
- `sectors.html`      Sectors and who we work with
- `how-we-work.html`  Approach, delivery principles, partnerships
- `projects.html`     Projects & Impact
- `insights.html`     Insights
- `contact.html`      Contact details and enquiry form

## Shared files
- `css/styles.css`  brand colours (variables at the top), layout, dark mode
- `js/main.js`      mobile menu and enquiry form; set `CONFIG.email` here
- `assets/`         logos cropped from the brand kit (replace with SVG when supplied)

The header and footer are repeated in every page, so a change to the menu or footer must be made in all 8 files
(use VS Code Find in Files / Replace in Files).

Before launch: set `CONFIG.email`, replace the [bracketed] contact placeholders (contact.html and the footer of each page),
and add Privacy Notice and Website Terms pages.
