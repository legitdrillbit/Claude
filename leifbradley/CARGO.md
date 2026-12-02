# Moving this site into Cargo (leifbradley.com)

Cargo is a hosted builder, so you can't upload these files as a folder.
Instead, you copy the CSS and the page markup into Cargo's editors.
The HTML files here are the local preview and the source to copy from.
Cargo moves its menus around now and then, so the names below may be slightly different.

## 1. Styles
Open your site's **Custom CSS** editor and paste in all of `style.css`.

## 2. Name in the top left
Put "Leif Bradley" in Cargo's site header (or make a page pinned to the *top*, set to *fixed*), aligned left, and link it to the homepage.
The `.top` rule in `style.css` shows the look: large, regular weight and underlined, in the `--name` colour.

## 3. Pages
Make one Cargo page for each file: `index`, `nova`, `editorial`, `repertoire`, `cv` and `contact`.
In each page's HTML/code view, paste only what's inside `<main> … </main>`.
Set `index` as the homepage.
Change links like `nova.html` to Cargo's page URLs (usually `/nova`).

On the `index` page, the `secret` line links nowhere for now.
Once secret has a domain, replace `#secret` with its address.

## 4. Photos (nova, editorial, repertoire)
Each project page shows one photo at a time, with previous/next and no scrolling.
Here that's done by `viewer.js`. Cargo may not run your own scripts, so in Cargo use its built-in **slideshow** gallery instead.
1. Upload the photos into the page.
2. Set the gallery to a slideshow with click-to-advance and previous/next arrows or text.
Fill in `alt` text with a short description of each photo.

## 4b. Contact form
The form in `contact.html` isn't connected to anything, so it doesn't send yet.
In Cargo, either use Cargo's own form or contact block, or put a form service's address (e.g. Formspree) in the form's `action=""`.
Replace `you@example.com` with your real email on the CV and contact pages.

## 5. Domain
In Cargo's site settings, under **Domain**, add `leifbradley.com` (this needs a paid Cargo plan).
Then, at the registrar where you bought the domain, add the DNS records Cargo shows you.
Add `www.leifbradley.com` too, so both addresses work.

## Preview locally
Open `index.html` in a browser. No build step or server is needed.
