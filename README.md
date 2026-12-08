# 944 Shop Companion

An offline, phone-friendly reader for the **Clark's Garage** Porsche 944 shop manual
([clarks-garage.com](https://clarks-garage.com/)).

Clark's Garage was created by **Clark Fletcher**, who wrote, photographed and organized most of its
procedures himself, with help from fellow owners. Clark passed away in the fall of 2017. The site is
kept online by its current owner in his memory. This app exists so his work stays easy to use in the
garage, even with no signal.

## What it does

- **Every page of the site, offline**: about 240 pages with every photo and diagram, plus the parts
  catalog PDFs. Once installed, it works in airplane mode.
- **Shop manual by chapter**: Engine, Fuel & Ignition, Electrical, Body, Transmission & Clutch,
  Brakes & Suspension, Troubleshooting, Miscellaneous, with the site's section codes (ENG-05, COOL-07…).
- **Search inside every page**, by part name, section code, or your own notes.
- **Saved pages, recently read, and personal notes** on any page.
- **Project checklist** for a restoration, with common 944 jobs linked to their procedures.
- **My car filter**: dims or hides pages for other models (Turbo, 16V, pre-1985.5).
- **Garage tab**: a torque spec finder (every torque value in the manual, linked to its page), a parts
  and shopping list with running totals, a service log with mileage and date reminders based on
  Clark's maintenance schedule, and backup/restore to a file.
- **Your own photos** on any page or project job (kept on the device, included in backups).
- **Step checkboxes** beside each numbered step of a procedure.
- **Garage mode** (sun button at the top): bigger text, and the screen stays on.
- **Name your build** under the title.
- **First-run setup**: model year, model (944, S, S2, Turbo, Turbo S, 924S), mileage, build name and
  photos of the car. All of it can be changed later in **Settings** (gear button).
- **Job costs**: add a cost to any project job. The Project card shows money spent on finished jobs,
  estimates for open ones, and money-pit achievements (with a photo) at $25, $100, $500, $1k, $5k, $10k.
- **Light / dark** switch at the top, or match the device.
- **Parts for a job**: “Add part” on a page (or “Parts” on a job) lists the parts Clark gives for that
  procedure, with part numbers, to tick and add to the parts list.
- **Part prices**: a dated snapshot of FCP Euro prices for the part numbers Clark lists
  (`tools/price_snapshot.py`, see the notes in that file on which sellers can be checked).
- **Work progress photos**: before, during and after photos for each job, shown on its page.
- **Suggested jobs** on the Project tab, from Porsche's maintenance schedule (as given in Clark's
  Maintenance Schedule) for the car's mileage, checked against the service log.
- **My car**: VIN decoder (model, year, plant, check digit) that also fills in setup, plus factory options
  entered from the option sticker and named from Clark's Option Codes list, and paint and interior codes.
- **Specs**: fluids, capacities, plug gap, belt tension, rotor limits, idle speed and more, each from
  Clark's pages and linked to its source, plus your own specs.
- **Unit converter**: torque, length, volume, pressure, temperature, distance and fuel economy.
- **Troubleshoot**: pick a symptom to see Clark's likely causes in order, what to check, and the procedure.
- **Tools per job**: “What you'll need” on each procedure, and a combined list for your open jobs.
- **Fuel log**: fill-ups, MPG between full tanks, cost per mile, and a warning when MPG drops.
- **Build report**: one page with the car, options, finished jobs with costs and photos, service log,
  parts and fuel. Print it, save it as a PDF, or save the file.
- **More than one car**: each car keeps its own jobs, logs, options and photos (Settings › My cars).
- **Labels and bags**: tap the tag beside any step to make a bag-and-tag label with a short code (WP-08) and a QR
  code. Print on Avery sticker sheets, on a label printer set up as a printer, send images to a label maker's
  phone app (Brother iPrint&Label and similar), or just write the code with a marker. Make your own labels for
  harness plugs and parts on the shelf. Every label is a bag in Garage › Bags: what's in it, where it's stored,
  photos, and the install step that puts it back, which marks it back on when you tick it. Search a code (or
  scan its QR) to jump back to the step.
- Tap any photo or diagram to open it full screen: pinch or double-tap to zoom, drag to move. On TV,
  the remote arrows move the photo, OK zooms in, and Back closes it.

Not included: the site's forum and chat room.

## Install on a phone or tablet

Open the app's web address (GitHub Pages, below), then:

- **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
- **Android (Chrome):** ⋮ menu → *Install app*.

The first visit stores the manual on the device (about 40 MB). Parts catalog PDFs are stored the first
time each one is opened. Saved pages, notes and the job list are kept on the device.

## Hosting

It's a static site with no build step needed to serve it. Turn on **GitHub Pages** for the `main`
branch (Settings → Pages → Deploy from branch → `main` / root). Any static host works, including
clarks-garage.com itself: copy the repository's files into a folder there.

## Updating the content

```bash
tools/build.sh            # politely mirrors clarks-garage.com into ./mirror, then rebuilds
tools/build.sh /path/to/existing/mirror   # rebuild from a mirror you already have
```

This runs:

1. `tools/build_content.py`: cleans each page (removes old layout markup, keeps text, tables, photos
   and links), rewrites links to work inside the app, and writes `data/pages.json`, `data/files.json`
   and `content/`.
2. `tools/make_shells.py`: writes `index.html` (the installable app) and `artifact.html`.
3. `tools/make_sw.py`: writes `sw.js`, the service worker that stores everything for offline use.

Requires Python 3 with `beautifulsoup4` and `lxml`, and `wget`.

## Code layout

| File | What it is |
| --- | --- |
| `index.html` | App shell for the installable web app |
| `app.js` | The app: table of contents, reader, search, saved pages, notes, project list |
| `app.css` | Styles (light and dark) |
| `sw.js` | Service worker (generated) |
| `data/pages.json` | Every page's cleaned HTML and plain text (generated) |
| `content/` | Photos, diagrams and PDFs from the site (generated) |
| `fonts/` | Barlow Condensed, Inter, JetBrains Mono (SIL Open Font License) |
| `vendor/qrcode.js` | QR code generator by Kazuhiko Arase (MIT), loaded only when making labels |
| `tools/` | Mirror and build scripts |

## License

Code: [MIT](LICENSE). Content: © Clark Fletcher / Clark's Garage, used with permission
([CONTENT-NOTICE.md](CONTENT-NOTICE.md)). Fonts: SIL Open Font License 1.1. `vendor/qrcode.js`: MIT, © Kazuhiko Arase.
