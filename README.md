# regby.org website

A single responsive page (desktop and mobile in one file). Plain HTML, CSS and JavaScript:
no framework, no build step, no dependencies, and no requests to other servers (fonts are self-hosted).

## Look at it locally

- Quickest: unzip and double-click `index.html`.
- Closer to real hosting: from this folder run `python3 -m http.server 8080` and open http://localhost:8080

## Files

```
index.html                 all page content and copy
css/site.css               all styles (design tokens at the top, mobile rules after each section)
js/site.js                 menu, video, scroll reveal, walkthrough, live demo, code-lifecycle slider
assets/regby-logo.svg      wordmark + logomark
assets/favicon.svg         same favicon as regby-web
assets/apple-touch-icon.png  iPhone and iPad home-screen icon (180 × 180)
assets/regby-explainer.mp4 56 s explainer video (~10 MB, H.264)
assets/regby-explainer-poster.jpg  video poster, also used as the social preview image
assets/demo-qr.png         QR shown in the live demo
assets/screens/*.webp      real app screens used in the step-by-step walkthrough
fonts/                     Inter and JetBrains Mono (woff2) + their SIL Open Font License files
LICENSE                    MIT License
TRADEMARKS.md              how the ReGBY name and logo may be used
CNAME, .nojekyll           GitHub Pages settings (custom domain regby.org)
.well-known/nostr.json     Nostr address regby@regby.org
```

## Deploy

Any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages, nginx). Upload the folder as-is.
All paths are relative, so it also works from a sub-folder.

## Links used on the page

| Where | URL |
|---|---|
| "Launch Demo" buttons (header, under the demo, "Try it yourself" band) and footer | https://demo.regby.org |
| SDK (header) and regby-sdk row | https://github.com/ZenTenApp/regby-sdk |
| GitHub (header and mobile menu) | https://github.com/ZenTenApp?q=regby&type=all&language=&sort= |
| GitHub (footer) and regby-web row | https://github.com/ZenTenApp/regby-web |
| regby-middleware row | https://github.com/ZenTenApp/regby-middleware |
| Protocol spec row | https://github.com/ZenTenApp/regby-middleware/blob/main/docs/spec.md |
| "Open an issue on GitHub" | https://github.com/ZenTenApp/regby-web/issues |
| The footer's "trademarks" link | https://github.com/ZenTenApp/regby-sdk/blob/main/TRADEMARKS.md |
| The footer's "MIT License" link | https://github.com/ZenTenApp/regby-sdk/blob/main/LICENSE |

## Interactive parts (js/site.js)

1. **Mobile menu**: below 900 px the header shows the logo, the SDK button and a menu button.
2. **Hero video**: plays muted and loops (browsers only allow muted autoplay). It does not autoplay
   for visitors with "reduce motion" turned on; the controls are always there.
3. **"A protocol, not a platform."**: the four bars fill in, the text rises and the green brush stroke
   draws itself once, when the section scrolls into view (IntersectionObserver). Without JavaScript or
   with reduced motion it simply shows finished.
4. **Step-by-step walkthrough**: 8 steps (data in `STEPS`), Play/Pause, back/next, and
   "Look inside this message". Below 900 px the two phones sit side by side and the step pills scroll.
5. **Live demo**: runs entirely in the page. It is not connected to the broker: codes are random, the
   "Paste" button pastes the merchant's code, and typing the same code twice shows the
   single-use error, just like the real app.
6. **Code lifecycle slider**: shows the broker's answer at each code age (live, expired, locked, reissuable).

## Design tokens

Code colours: red `#e04b47`, green `#2ca05e`, blue `#3364af`, yellow `#e8b62c`.
Logo corner pieces use the logo's own values: `#e0424a`, `#2fa161`, `#3166ac`, `#e8b43e`.
Ink `#111318`, body text `#3b4250` / `#4a515f`, lines `#e3e5ea`, soft background `#f4f5f8`.
Merchant `#0f5a88`, customer `#0f8888`, teal button `#0d7a7a`.
Type: Inter 400–700 for everything; JetBrains Mono for protocol names like `regby_content`.

## Notes before launch

- The social preview image (`og:image`) is the video poster. A dedicated 1200 × 630 card would look better.
- The video is ~10 MB. Consider a CDN, or a smaller extra encode for mobile.
- The GitHub links assume the repositories are public.
- The ReGBY wordmark is an SVG, so no Conthrax font file is needed or included
  (Conthrax's desktop license doesn't cover web embedding).
- No analytics, cookies or tracking are included.

## License

The code is released under the [MIT License](LICENSE).
The ReGBY™ name and logo are trademarks of ZenTenApp and are not covered by the MIT License.
See [TRADEMARKS.md](TRADEMARKS.md).
The fonts in `fonts/` keep their own SIL Open Font License.

© 2026 ZenTenApp · MIT License
