# Moving this site into Cargo (leifbradley.com)

Cargo is a hosted builder, so you can't upload these files as a folder.
Instead, you copy the CSS and the page markup into Cargo's editors.
The HTML files here are the local preview and the source to copy from.
Cargo moves its menus around now and then, so the names below may be slightly different.

## 1. Styles
Open your site's **Custom CSS** editor and paste in all of `style.css`.
In Cargo, the `.side`/`main` rules (the fixed sidebar) aren't needed, because Cargo handles that with a pinned page (step 2).
The `.grid`, `.plates`, `.pair`, `.meta`, `.lede`, `.info` and `.pager` rules are the ones that matter inside Cargo pages.

## 2. Sidebar → pinned page
Make a page called "Nav" and paste in the contents of `<header class="side">` from any page.
In the page settings, turn on **Pin** set to *left* and *fixed*, and make it show on every page.
Remove the `aria-current` attributes. Cargo marks the active link with its own class, which you can style if you want the arrow.

## 3. Pages
Make one Cargo page per file: `index`, `series-one`, `series-two`, `series-three`, `info`.
In each page's HTML/code view, paste only what's inside `<main> … </main>`.
Set the `index` page as the homepage.
Change links from `series-one.html` to Cargo's page URLs (usually `/series-one`).

## 4. Photos
Upload your real photos into each Cargo page, and replace the `images/placeholder-*.svg` tags with the uploaded images.
- **Index:** one cover image per series inside its `<div class="thumb">`. It gets cropped to 4:5.
- **Series pages:** one image per `<figure>`. Use `<figure class="pair">` for two images side by side.
- Fill in `alt` text with a short description of each photo.

## 5. Domain
In Cargo's site settings, under **Domain**, add `leifbradley.com` (this needs a paid Cargo plan).
Then, at the registrar where you bought the domain, add the DNS records Cargo shows you.
Add `www.leifbradley.com` too, so both addresses work.

## Preview locally
Open `index.html` in a browser. No build step or server is needed.
