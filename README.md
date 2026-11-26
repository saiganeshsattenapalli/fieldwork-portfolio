# Fieldwork

Four self-initiated design studies for fictional brands, developed in 2026. Fieldwork is the editorial name of this portfolio. All projects are independent concept work.

Open `index.html` to browse the site. Its six pages use plain HTML, CSS and JavaScript. Fonts, images and downloads are included locally.

## Publish with GitHub Pages

1. Unzip the portfolio and create a public GitHub repository. A short repository name such as `fieldwork` will also be the site’s URL path.
2. Copy the **contents** of the `fieldwork` folder into the repository root. Put `index.html`, `style.css`, `site.js`, `.nojekyll` and `assets/` at the same level. Include the remaining HTML pages, favicon and README. If your file browser hides dotfiles, enable its hidden-file view to include `.nojekyll`.
3. Commit the files to the `main` branch and push the commit to GitHub. The complete SVG and PNG downloads belong in the repository alongside the preview images.
4. Open the repository’s **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then choose **Save**.
5. Open the Pages deployment in the repository’s **Actions** tab. Once it succeeds, use **Visit site** under **Settings → Pages**. A project repository normally appears at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
6. Open a case study, change the asset-library filter and download an SVG from the published site. Future commits to the selected branch update the site.

The portfolio uses relative URLs so the same files work under a GitHub project subdirectory. Publishing makes the portfolio and its source artwork available publicly. [GitHub’s publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Preview locally

Opening `index.html` directly is sufficient for browsing. Chrome can open local artwork links in the browser when you use this mode. Each original is already saved in its project folder. For one-click downloads, use the local HTTP preview or the deployed site. To test the deployed directory structure with a web server, run the following inside the extracted `fieldwork` folder and open the address printed by Python.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Edit the portfolio

- **Pages.** The home page is `index.html`. Each brand has its own named HTML file. The About section is part of the home page.
- **Typography and layout.** `style.css` contains the responsive layout, colour variables, self-hosted fonts and mobile rules. DM Sans and Instrument Serif are distributed with their licences in `assets/fonts/`.
- **Interactions.** `site.js` controls the gallery/index switch, library filters, enlarged previews, ZEST flavour selector and BLOOM carousel selector.
- **Artwork.** The four directories within `assets/` contain standalone SVG masters, PNG exports and lightweight WebP previews. Open an SVG in a vector editor to select paths, change fills or edit live type. The custom wordmarks use paths. System fonts in the artwork may render differently across editors. The PNGs preserve the supplied appearance.
- **New exports.** After changing an SVG, export a PNG with the same basename and refresh its WebP thumbnail in `previews/`. Project covers use `cover.webp`. The HTML pages can also reference the updated SVG directly.
- **Library.** `assets.html` lists each design with preview and download links. Each project’s case study links directly to its filtered library.

## Project files

| Project | Included work |
| --- | --- |
| KOVA Coffee | Wordmark, reverse version, roaster lockup, bean symbol, construction grid, palette, type specimen, letterhead, two-sided card, cup colourways, flat cup art, usage guidelines and studio cover |
| ZEST | Blood orange, white pomelo and calamansi labels, three individual vector can mockups, range composition, studio composition and fruit illustration development |
| STRIDE | Custom lettering, runner illustration, movement study, two posters, billboard master, roadside billboard and bus shelter applications |
| BLOOM | Camellia illustration, campaign key visual, two Instagram posts, two stories, four carousel frames, two banners and development boards |

The KOVA cover in `assets/kova/studio.png` is a raster studio interpretation made with built-in ImageGen from the original vector cup drawing. Its editable counterpart is `assets/kova/cup-pair.svg`. The remaining project covers are rendered from their SVG masters.

<details>
<summary>KOVA studio rendering prompt</summary>

Use case: sketch-to-render. Make a premium editorial product photograph, ultra-wide landscape approx 2.6:1. Reference is the exact KOVA Coffee Roasters brand artwork and two front colourways. Convert the flat drawing into a tactile luxury still life photographed on a real burnt orange seamless paper studio set. Art direction: a dark terracotta-orange cup with dark espresso brown lid and oat-white KOVA wordmark tipped about 18 degrees counterclockwise, and an ivory cup with a cream lid and dark brown KOVA wordmark tilted about 13 degrees clockwise. The cups float gently, facing each other with a little space between them. Keep their true tapered coffee cup proportions, sculpted embossed takeaway lids, matte papery fine tooth material, printed letter ink subtly curving with surfaces. Sidelight from upper left. Real sophisticated warm raking light with long grounding shadows cast back-right onto a burnt orange plinth/surface. Seamless rich warm burnt-orange background, designer campaign photography. Faithfully preserve original chunky geometric KOVA logo with bean slit inside O, and small tracked COFFEE ROASTERS beneath. Two cups occupy middle 55% of wide image, full cups visible, leave safe margins above and below, no other objects, no extra text or symbols outside cups. Chic photorealistic art direction with deep dimensionality, not a flat illustration. Hero image for independent design portfolio, not a page or interface.

</details>
