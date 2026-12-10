# Imaginea Billing Solutions website

Static multi-page site (plain HTML, CSS and JS). No server, database or plugins needed.

## Pages
index, services, medical-billing, dental-billing, revenue-cycle-management, insurance-verification,
credentialing, ar-denial-management, patient-services, who-we-serve, technology, compliance (HIPAA),
about, contact, privacy-policy, terms, 404. Plus sitemap.xml and robots.txt.

## Logo (their original logo, unchanged)
On GitHub Pages, the deploy workflow (.github/workflows/pages.yml) downloads the original logo into `logo.png` automatically on every publish.

The site uses Imaginea's own logo file, exactly as it is:
https://imagineabillingsolutions.com/wp-content/uploads/2022/07/logo-1.png

The site looks for it in this order:
1. `logo.png` (a copy inside this site, the safest option)
2. the original file on their current website
3. a plain text name, only if both are missing

IMPORTANT: if the new site replaces WordPress on the same hosting, the original file is deleted along with WordPress.
So save the logo into this site BEFORE removing WordPress, using one of these:

Option A, any computer:
1. Open the logo link above.
2. Right-click the image and choose "Save image as".
3. Name it `logo.png`.
4. Put it inside the main folder of this site.

Option B, cPanel File Manager: see steps 2, 3, 9 and 10 in the cPanel section below.

Option C, Google Cloud Shell or any terminal (inside the site folder):
```
curl -o logo.png https://imagineabillingsolutions.com/wp-content/uploads/2022/07/logo-1.png
```

Where the logo appears: top-left of every page (46 px tall) and in the footer.
The footer is dark blue, so the logo sits on a white rounded panel there. The same white panel is used in dark mode, so the logo's own colors never change.

## Deploy on GitHub Pages (step by step)
1. Open github.com and create a new repository (for example `imaginea-site`).
2. If the repository already has an older version: open it, select each old file, delete it, and commit.
3. Click "Add file" then "Upload files".
4. Drag in everything inside this folder (all .html files, the main folder, sitemap.xml, robots.txt).
5. Click "Commit changes".
6. Go to Settings, then Pages.
7. Source: "Deploy from a branch". Branch: `main`, folder `/ (root)`. Save.
8. To use imagineabillingsolutions.com: in Settings > Pages > Custom domain, type the domain and save, then point the domain's DNS to GitHub Pages.

## Deploy on the existing web host (cPanel / File Manager)
1. Take a backup of the current site first.
2. In File Manager, open `public_html/wp-content/uploads/2022/07/`.
3. Right-click `logo-1.png` and choose Download (keeps the original logo safe).
4. Go back to `public_html`.
5. Move the old WordPress files into a backup folder (do not delete them until the new site is checked).
6. Upload `Imaginea-Website.zip` into `public_html`.
7. Right-click the zip and choose Extract.
8. Move everything from the extracted `Imaginea-Website` folder up into `public_html`.
9. Open the main folder and upload the downloaded `logo-1.png`.
10. Rename it to `logo.png`.
11. Open the domain in a browser and check every page.

## Contact form
The form opens the visitor's email app with the message filled in, addressed to hello@imagineabillingsolutions.com.
To receive submissions directly, connect a form service (for example Formspree) in `assets/app.js`.

## Check before going live
- Testimonials: only two short quotes from the current site are used (Darien, Mike). Add the full approved ones.
- HIPAA page: confirms BAA, training, MFA and encrypted transfer. Confirm each is true for Imaginea.
- Privacy policy and terms are plain starting text; have them reviewed.
- The Technology page report shows sample figures and is labelled as sample.

## Editing
`build.py` (in the zip's tools folder) regenerates all pages from one place: `python3 build.py`.
