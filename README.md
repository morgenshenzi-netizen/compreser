# Compreser - photo & video tools that run in your browser

Compress and convert photos and videos, resize and crop images. **Nothing is uploaded**: all work is done
inside the browser, so the site is just static files and can be hosted for free (for example on Vercel).

## Run on your own computer
Needs Node.js 18+.

    npm install
    npm run dev

Open http://localhost:5173  (only one terminal is needed now, there is no server any more).

## Host it for free on Vercel
1. Put this folder on GitHub (a new repository; `node_modules` and `public/ffmpeg` are ignored automatically).
2. On vercel.com: **Add New > Project**, pick the repository. Vercel detects Vite, nothing to change:
   Build command `npm run build`, Output directory `dist` (already set in `vercel.json`).
3. Press **Deploy**. Every `git push` updates the site.

The layout is responsive: phones and tablets get a menu button (hamburger) instead of the top links.

## Things you can change
- `src/config.js`
  - `CHRISTMAS`: Santa hat + snow ("auto" = Dec 1 - Jan 6, true = always, false = never)
  - `MAX_IMAGE_MB` / `MAX_VIDEO_MB`: biggest files accepted
  - `CONTACT_EMAIL` / `CONTACT_FORM_URL`: where the Contact page sends messages (see the comments there)
  - `LOAD_VERB`: the word in "Loading your video.."
- `public/sky.jpg`: the sky background. `public/footer-clouds*.png`: footer clouds.
- Dark mode: click the hanging orange tag.

## How it works
- Photos: the browser's Canvas (JPG, WebP, PNG) plus small WASM encoders for AVIF and GIF.
- Videos: WebCodecs through the Mediabunny library (MP4, M4V, MOV, MKV, WebM). Chrome and Edge are the fastest
  because they can use the graphics card.
- AVI, FLV and WMV (and any video the browser cannot handle itself) use ffmpeg.wasm, a slower "compatibility mode".
  Its files are copied to `public/ffmpeg` automatically by `npm install`.
- Limits: very big videos can run out of browser memory (default limit 700 MB). Animated GIFs become still pictures.
