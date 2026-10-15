# Potent World Global Ltd — Website (profile-aligned, purple/orange)

Static HTML/CSS/JS. No build step, no CMS — upload and go.

## What's in here

```
index.html        Home
about.html         About Us
services.html      EPCIC and technical services listed in the company profile
projects.html      Project references documented in the company profile
events.html        Events and exhibitions
partners.html      Partners + clients
contact.html       Contact form (working) + office details + map
css/styles.css     All styling, animations, design tokens
js/main.js         Nav, scroll reveals, counters, form handling — all wired up
robots.txt         Crawl permissions
sitemap.xml        Full page list for Search Console
.htaccess          301 redirects from old URLs + HTTPS force + caching
images/            Extracted presentation media, company logo, client logos and partner logos
files/             Company profile presentation and letterhead
```

## Everything is wired up and working

- **Navigation** — every link goes to a real page. Mobile hamburger menu works
  (tap "Menu" under 900px width).
- **Contact form** — validates required fields, then opens the visitor's email
  app pre-filled and addressed to info@potentworldltd.com. This works the
  moment you upload the files, no backend needed. For a form that submits
  silently without opening email, swap in Formspree (see below).
- **Phone/email links** — `tel:` and `mailto:` links throughout dial/email
  directly from mobile.
- **Animations** — scroll reveals, animated stat counters, the EPCIC flow
  line, card hover glow, magnetic CTA button, cursor spotlight — all pure
  CSS/JS, no dependencies, degrade gracefully with `prefers-reduced-motion`.

## Before you go live

1. The company profile presentation is in `/files/`. Its embedded media has
   been extracted to `/images/presentation/`; selected client logos, partner
   logos, the company logo, and the PSV test-bench photo are also filed under
   `/images/` and used by the relevant pages.

2. The project-reference and company-profile download buttons link to the
   supplied PowerPoint company profile. Separate `PR.pdf` and
   `work-experience.pdf` files have not been supplied.

3. **Optional: upgrade the contact form.** The mailto fallback works today.
   For a proper silent submission, sign up at formspree.io (free), then in
   `contact.html` change:
   ```html
   <form id="contact-form">
   ```
   to
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
   and remove the `e.preventDefault()` line in `js/main.js`'s form handler
   (or just leave both — the JS mailto fires as a fallback either way).

## Company-profile alignment

- The homepage and `services.html` describe EPCIC, electrical installation and
  maintenance, instrumentation and automation, calibration and
  re-certification, oil and gas metering, fire and gas systems, flow and flare
  meters, valve services, flowline equipment, electric vehicles and
  rechargeable batteries, manpower, training, and ICT.
- `projects.html` summarizes project references documented in the profile:
  OFON 2 PSV calibration, AKPO FPSO valve repairs, NAOC fire and gas/PAGA work,
  the Indorama metering skid delivered to TOTAL E&P, and work at Bristow and
  TOTAL E&P.
- The homepage labels experience and project totals as figures from the
  supplied profile; verify these remain current before presenting them as
  current totals.
- `events.html` lists the Korea Biz-Trade Show and ENLIT events.
- Partner logos on `partners.html` are sourced from the partners' official
  websites and stored locally under `/images/partners/`.
- Search metadata and structured descriptions reflect profile-listed
  capabilities and references rather than unverified service specifications.

## Deploying

1. Test on a staging subdomain first — check every link, image, and the form.
2. Back up the old site, then upload this folder's contents to the web root.
3. Keep `.htaccess` in the root — it 301-redirects the old URLs (the ones
   with spaces) to the new clean ones, which preserves whatever ranking the
   old pages already had instead of losing it in the switch.
4. Submit `sitemap.xml` in Google Search Console and request indexing for the
   pages you want search engines to discover.
5. One more high-value step outside the website itself: claim/verify a
   **Google Business Profile** for Potent World Global Ltd at both office
   addresses. For a local service query like "valve servicing Nigeria" or
   "valve servicing Port Harcourt," the Google Maps 3-pack often outranks
   organic results entirely — this is usually the single highest-leverage
   action for exactly the kind of search you're targeting.
