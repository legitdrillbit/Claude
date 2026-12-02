# Moving this site into Cargo (leifbradley.com)

Cargo is a hosted builder, so you can't upload these files as a folder.
Instead, you copy the CSS and the page markup into Cargo's editors.
The HTML files here are the local preview and the source to copy from.
Cargo moves its menus around now and then, so the names below may be slightly different.

## 1. Styles
Open your site's **Custom CSS** editor and paste in all of `style.css`.

## 2. Name in the top left
Put "Leif Bradley" in Cargo's site header (or make a page pinned to the *top*, set to *fixed*), aligned left, and link it to the homepage.
The `.top` rule in `style.css` shows the look: large, bold and not underlined, in the `--name` colour.

## 3. Pages
Make one Cargo page for each file: `index`, `nova`, `editorial`, `repertoire` and `cv`.
In each page's HTML/code view, paste only what's inside `<main> … </main>`.
Set `index` as the homepage.
Change links like `nova.html` to Cargo's page URLs (usually `/nova`).

## 4. Photos
Upload your photos into each project page, and replace the `images/placeholder-*.svg` tags with the uploaded images.
Use one image per `<figure>`, or `<figure class="pair">` for two side by side.
Fill in `alt` text with a short description of each photo.

## 5. Domain
In Cargo's site settings, under **Domain**, add `leifbradley.com` (this needs a paid Cargo plan).
Then, at the registrar where you bought the domain, add the DNS records Cargo shows you.
Add `www.leifbradley.com` too, so both addresses work.

## Preview locally
Open `index.html` in a browser. No build step or server is needed.
