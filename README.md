# Asma Makabul Mulla — Actor Portfolio

A single-page casting portfolio: plain HTML, CSS and a small script. No build step, no framework.

Open `index.html` in a browser to look at it. To test the YouTube players, serve the folder over HTTP
(for example `npx serve .`), because YouTube embeds may refuse to play from a `file://` page.

## Files

```
index.html               page + inline critical CSS (header, nav, buttons, hero) + JSON-LD
assets/css/tokens.css    design tokens: colours, fonts, type scale, spacing, radius, shadows, motion, 4 themes
assets/css/styles.css    all other components; references tokens only
assets/js/main.js        mobile menu, current-section highlight, click-to-load YouTube, footer year
assets/images/           WebP placeholders (one file per width) + favicon.svg + og-1200x630.jpg
```

## Switching theme

Change `data-theme` on the `<html>` tag: `cinematic` (default), `editorial`, `minimal` or `indie`.
To make a new theme, copy one `[data-theme="…"]` block in `tokens.css` and change the values.
Also update `<meta name="theme-color">` in `index.html` to the new background colour.

## Replacing photos

Every photo slot is marked `<!-- PHOTO SLOT: name -->` in `index.html`. Export each photo as WebP at
the sizes below and overwrite the placeholder files with the **same file names**.

| Slot | Ratio | Files (width in px) | Used in |
|---|---|---|---|
| hero-16x9 | 16:9 | 800, 1280, 1920 | Hero (keep the face in the right third) |
| closeup-4x5 | 4:5 | 480, 960 | About |
| full-length-2x3 | 2:3 | 480, 960 | At a Glance |
| portrait-expressive-4x5 | 4:5 | 480, 960 | Looks |
| traditional-attire-4x5 | 4:5 | 480, 960 | Looks |
| western-attire-4x5 | 4:5 | 480, 960 | Looks |
| film-bardovi-2x3, film-shivayan-2x3 | 2:3 | 400, 800 | Films |
| tv-dakkhancha-raja-jyotiba-16x9, tv-premacha-game-16x9, tv-julta-julta-jultay-ki-16x9 | 16:9 | 640, 1280 | Television |
| og-1200x630.jpg | 1.91:1 | 1200 (JPEG) | Social share preview |

`video-01-16x9-480.webp` and `video-02-16x9-480.webp` are the YouTube thumbnails of the two acting videos.
Only use film and TV images you have the right to publish.

### Gallery

The Gallery (under At a Glance) holds every photo from every Instagram link supplied, plus every photo that was
ever on the page, including ones later swapped out of a card or cover. **Never remove a photo:** when a card or
cover photo changes, add the old one to the gallery (unless it was taken out on request: Bardovi premiere photos 3, 4, 6, 7,
both Shivayan posters and the two striped-shirt photos were removed on request). The newer gallery images are in `assets/images/gallery/`
(4:5, 480 and, where the source is large enough, 960 px). On tablet and desktop the first 12 show, then
"Show all photos"; on phones the row scrolls sideways through all of them.

### Photos currently in use (from Instagram @muullaasma.6)

| Slot | Source file in `source-photos/instagram/` |
|---|---|
| hero-16x9, og-1200x630 | traditional-c1-01 (portrait placed right, blurred copy behind) |
| closeup-4x5 (About) | post-CVLaHs0oDx6 (black and white) |
| portrait-expressive-4x5 | expressive-DE5G74VTqfo (2nd photo of post DE5G7_PzA1t) |
| traditional-attire-4x5 | traditional-c1-02 |
| western-attire-4x5 (caption "Contemporary") | contemporary-CRGyEWKAsC2 (photographer watermark: Sudharshan Jadhav) |
| full-length-2x3 (At a Glance) | post-CRJ1RQzASMp (photographer watermark: Sudharshan Jadhav) |
| look-glamour-4x5 | post-CJf7x8hgPLi |
| look-tuljabhavani-4x5 | post-CH8e0zig2n2 (as Tuljabhavani in Dakkhancha Raja Jyotiba, 937 px source) |
| look-party-4x5 | post-CJOrQW8AChX |
| look-tuljabhavani-throne-4x5 | post-CIgEXBCgJhL-3 (3rd photo of the post; Instagram only has it at 469 px, so 480 px only) |
| look-festive-4x5 | post-CJNKToGg6TD |
| look-playful-4x5 | post-CJNJ29qgKuw |
| gallery/sparklers (was the showreel cover) | traditional-c2-01 |

Unused: post-CJeNZj9gP9b (on set as Tuljabhavani with a second person). Photographer watermarks
(Ranjeet Photography, Sudharshan Jadhav) are left in place as credit.

Shivayan card: character poster "Aasma as Zeenat" from Instagram post CKoO_I_gcjn
(`source-photos/posters/shivayan-poster-CKoO_I_gcjn.jpg`, 930×1162), fitted whole into the 2:3 frame
over a blurred copy, 400 and 800 px. The earlier poster is kept as `shivayan-poster.png`.

Bardovi card: the film still (`source-photos/posters/bardovi-still.png`, 663×632), cropped to 2:3, 400 px only.

TV cards: Dakkhancha Raja Jyotiba uses a still of Asma from the show, taken from her Instagram clip CMRNgthAs93
(`source-photos/tv/dakkhancha-still-CMRNgthAs93.jpg`, 640×640, cropped to 16:9, 640 px only). Julta Julta Jultay Ki uses a frame of Asma (0:23) from her episode clip, Instagram BypPOqUATEL
(`source-photos/tv/julta-still-BypPOqUATEL-0m23s.png`, 640 px only). Premacha Game Same To Same uses
official show artwork found online (1920×1080 via JioHotstar), original in `source-photos/tv/`. This artwork belongs to the channels and production houses; replace it with stills of Asma from the shows if they object or if you can get them.

`source-photos/` holds the full-size originals (22 photos from two Instagram posts) for recropping.
It is not linked from the page; leave it out when uploading the site.
Instagram serves these at 1066–1080 px wide, so the 960 px close-up is upscaled slightly from 799 px.
Ask Asma for the photographer's originals for sharper images, and confirm the photographer is happy
for them to be used (and whether they want a credit).

## Projects section

Eight television clips (after the Gallery), from `source-photos/tv/Projects.zip`, saved as `assets/videos/projects/*.mp4`
with a cover frame of Asma (`.webp`) for each. Shows were identified from her Instagram captions: Julta Julta Jultay Ki
(episode 259, first TV appearance), Premacha Game Same To Same (a scene, and Maha Ravivar episode 39) and Dakkhancha
Raja Jyotiba (five scenes as Devi Tuljabhavani). The videos play in the page; starting one pauses any other.
To add a clip: put the MP4 and a cover image in `assets/videos/projects/` and copy one `<li>` in the Projects section.

## Photo viewer

Every photo on the page (About, At a Glance, film and TV cards, Gallery) opens full size in a full-screen viewer;
arrows, swipe and the arrow keys move through all of them in page order. Full-size files are in
`assets/images/gallery/full/`. To make a new photo open in the viewer, wrap its `<img>` in
`<a class="gallery__link" href="(full image)" data-full-w="…" data-full-h="…" data-caption="…">`.

## Zumba section

Reels open in two ways. The 70 that Instagram lets play on other sites open full screen, cropped to the video
(each card carries its video shape in `data-ratio`). The 60 that Instagram blocks outside Instagram (marked
`data-embed="card"`) open in a boxed pop-up, also cropped to the video, showing Instagram's "Watch on Instagram" button.
Nothing is hosted here; if Instagram changes a reel's settings, move its `data-embed` mark accordingly.

135 Zumba reels from Instagram @muullaasma.6 (Dec 2018 to Oct 2026), newest first, including 5 posted by partner
studios (Slimpossible Powerzone Kolhapur, Glance Fitness Baner). They were selected by caption: zumba, झुंबा or a #zin tag.

- The list with codes, dates and titles is in `source-photos/zumba-reels.json`; covers are `assets/images/zumba/zumba-<code>.webp` (360×450).
- Titles come from the first line of each caption, with emoji and hashtags removed.
- 12 reels show at first; "Show more reels" reveals 12 at a time. Hidden covers are not downloaded until shown.
- Clicking a reel plays it in a pop-up using Instagram's own embed, so visitors stay on the site.
- To add a reel: copy an `<li>` in the Zumba section, change the reel code (in `href`, `data-reel` and the image name) and the title, then add its cover.

## Adding details later

The page shows only confirmed details. To add a year, character name or director later, add a line
such as `<p class="card__meta">2024</p>` under the title in that card.

Showreel: holds Acting Video 01 and 02 (stage performances). Audition Tapes (`#auditions`) holds Audition 01–05 from her YouTube channel.
To add a video, copy a card in either section and change `data-youtube-id`, the `id`, the title and the thumbnail.

Domain: the site is live at https://asmammulla.vercel.app/ (used in canonical, Open Graph, Twitter and JSON-LD). If a custom domain is added, replace that address in `index.html`.

## Deploying

The site is static: Vercel serves the repository as it is, with no build step. `vercel.json`
sets caching and security headers, and `.vercelignore` keeps `source-photos/` and this README
off the live site.

Vercel deploys `main` to https://asmammulla.vercel.app/. The Vercel account is on the Hobby
plan, which blocks automatic deploys of commits to a private repo by anyone other than the
account owner. So changes from other contributors go through a pull request:

1. Push the change to a branch and open a pull request into `main`.
2. The account owner merges it on GitHub with **Create a merge commit**. The merge commit is
   authored by the owner, so Vercel deploys it. A squash or rebase merge keeps the
   contributor as author and stays blocked.
3. If a deploy is still blocked, open it in Vercel → Deployments and click **Redeploy**.

## Pre-launch checklist

- [ ] All photo placeholders replaced (5–8 personal photos plus stills)
- [ ] Showreel finalised and its YouTube ID added
- [ ] Credits verified: film years and languages, character names, TV roles, theatre years and directors
- [ ] Contact details confirmed (phone numbers, email, Instagram handle)
- [x] Live address set (asmammulla.vercel.app)
- [ ] Link preview (OG image) checked with a link-preview tool
- [ ] Lighthouse above 90 for Performance, Accessibility and SEO (run on the live URL)
- [ ] Checked at 360px, 768px and 1440px, keyboard-only, and with reduced motion turned on
