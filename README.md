# AGR Solutions LLC — Static Website

Standalone static HTML/CSS/JS website for **AGR Solutions LLC** (vacant land cash buyer, Miami, FL), ready for zero-build hosting on **GitHub Pages**.

## Project Structure

- `index.html` — Main landing page
- `styles.css` — Shared responsive stylesheet
- `script.js` — FormSubmit AJAX handler (with direct contact fallback), FAQ accordion, mobile menu, and closing statement lightbox modal
- `ocala-fl-closing-hud.png` — Redacted HUD-1 closing statement (Ocala, FL)
- `favicon.svg` — Navy & gold AGR monogram favicon
- `sell-land-<state>/index.html` — Dedicated state pages for Florida, Alabama, North Carolina, Arizona, California, Tennessee, and West Virginia
- `robots.txt` & `sitemap.xml` — Search engine metadata

All internal links and asset paths are relative (`./` and `../`), so the site works identically under both `https://sgresolutions1.github.io/agr-solutions-website/` and a custom domain root.

## Enabling GitHub Pages on `main`

1. Open the repository on GitHub (`sgresolutions1/agr-solutions-website`) and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. GitHub Pages will publish the site at `https://sgresolutions1.github.io/agr-solutions-website/` within a minute or two.

## Adding a Custom Domain Later

1. Add a `CNAME` file in the repository root containing your domain (e.g., `agrsolutionsllc.com`) — or enter the domain in **Settings → Pages → Custom domain** (which creates the `CNAME` file automatically).
2. Point your DNS records at your registrar:
   - Apex domain (`A` records): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` subdomain (`CNAME` record): `sgresolutions1.github.io`
3. Enable **Enforce HTTPS** in **Settings → Pages** once DNS propagates.
4. Update the base URL in `robots.txt` and `sitemap.xml` to match your custom domain.

## Form Submissions

The Cash Offer forms submit via [FormSubmit](https://formsubmit.co/) to `agrsolutionsllc@gmail.com`. On the very first submission from the live domain, FormSubmit sends a one-time activation email to `agrsolutionsllc@gmail.com` — click the confirmation link once to activate delivery.
