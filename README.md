# GNBG Competitions

A common home for the GNBG numerical global optimization competitions, connecting the 2024, 2025, 2026 and 2027 editions and future variants.

Each competition tile opens an overview. Visitors leave the hub only after choosing an explicit website link. The collection includes searchable editions, archive filters, an organizer collection with a tile for each organizer, and links to ACE and EcXplain.

## Run or host

This is a static website. Open `index.html` locally or upload its contents, together with `styles.css`, `app.js`, `content.js` and `assets/`, to the root of a GitHub Pages repository or another static host. No installation, build, account or backend is required.

## Add an edition

Edit `content.js` and add a record to `GNBG_CONTENT.editions`. Follow an existing record and specify:

- A unique `id`, `year`, `name`, `title`, `status` and `category` (`latest` or `archive`).
- An accent `color` and local `image` path.
- `venue`, `tag`, `summary` and `description`.
- `facts` as label/value pairs and optional `features`.
- `links` as objects containing a readable `label` and an official `url`.

The tile, overview panel, search and edition count update from the content records. Set prior editions to `archive` when appropriate. To change the featured edition, update the hero image, caption and its `data-open` identifier in `index.html`.

Community panels are defined in `GNBG_CONTENT.extras`. Organizer profiles are defined in `GNBG_CONTENT.organizers`; the organizer tiles are generated automatically. The organizing team consists of Rohit Salgotra, Kalyanmoy Deb and Amir H. Gandomi. Rohit is the primary contact. New community tiles in the HTML use `data-open="record-id"` to open their record.

## Assets

The four transparent landscape illustrations were generated for this hub. They are illustrative art, not plots of measured benchmark surfaces. The ACE mark was adapted from the organizer-supplied logo with a transparent background. Rohit Salgotra's photo was supplied by the organizer. Kalyanmoy Deb's and Amir H. Gandomi's photographs and the EcXplain logo were obtained from the official EcXplain website repository. Original generated assets are preserved separately from the deployed site.

Landscape assets: `assets/landscape-2024.png` through `assets/landscape-2027.png`.

Transparent logo: `assets/ace-transparent.png`.

## Contact

Rohit Salgotra — primary contact, AGH University of Krakow, Poland.

Personal website: https://rohitsalgotra.github.io/

Competition enquiries: nicresearchgroup@gmail.com

## GNBG identity

The new GNBG logo combines a mint contour-landscape G with an amber optimization path. `assets/gnbg-mark.png` is used in the header, footer and favicon; `assets/gnbg-logo.png` includes the generated full wordmark. Both have transparent backgrounds.

## Compact layout and colours

The shared footer places GNBG at left, ACE in the centre and competition contact information at right on desktop. Future additions are a tile within the Beyond the Benchmark community collection; there is no separate future-editions or enquiry section. The palette adapts EcXplain navy (#101b2d and #15243a), lime (#d5f56c) and coral (#ff765d) to the dark tile layout.

## PHYBORA project tile

PHYBORA appears under Beyond the Benchmark with an overview, its website (https://phybora.github.io/), source repository (https://github.com/rohitsalgotra/PHYBORA) and preprint (https://arxiv.org/abs/2612.08162). The transparent logo at `assets/phybora-logo.png` combines a folded landscape letter P with an amber point in its valley. The mark appears in both the tile and overview. It is an illustrative brand asset, not a measured energy plot.

The primary-contact role is labelled once in the compact contact block. The organizer cards use the same Organizer label, and the header has no individual contact badge.
