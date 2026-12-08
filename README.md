# KidoFar

KidoFar kids live-cartoon streaming PWA starter.

## Included
- Green-and-white KidoFar home screen and All Cartoons grid
- Search, favorites, navigation drawer
- Live HLS player (Hls.js), play/pause, 10-second controls, fullscreen, rotate request, subtitles toggle, settings
- No episode system and no download button
- 58 stream entries imported from the supplied channel-link file
- PWA manifest, service worker, square app icon

## Publish with GitHub Pages
1. Create a new GitHub repository (for example `kidofar`).
2. Upload **all files inside this folder** to the repository root (not the folder wrapper).
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site. Open the provided Pages URL on Android and use the browser menu → **Install app / Add to Home screen**.

## Change streams later
Edit `channels.json`. Each entry has `name` and `url`.

## Notes
Some streams may not play in a browser because of provider CORS restrictions, unsupported codecs, expired links, or HTTP-only sources. HLS playback support does not guarantee every source works. Use only streams you are authorized to distribute.
