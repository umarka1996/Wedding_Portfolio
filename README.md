# Wedding Invitation Website

A responsive one-page wedding invitation website using HTML, CSS and JavaScript.

## Files
- `index.html` — website content
- `style.css` — ivory, champagne gold and beige styling
- `script.js` — countdown, event schedule, Google Maps and Google Calendar

## Changing the details
Edit the `wedding` object in `script.js` for the date, times, venue, map link and events. The couple's names also appear in `index.html` (title, description, main banner and footer).

## Still to add
- Reception: if there is one, add it to `events` in `script.js`.
- Gallery: it is hidden until real photos are added. Replace the sample images and the introductory text in `index.html`, then remove `hidden` from the gallery section and its menu link.

## Preview locally
Keep all three files in the same folder and open `index.html` in a modern browser.
For a more reliable local preview, run a local static server from this folder:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish
You can publish this folder using GitHub Pages or Netlify. After publishing:
1. Open the public URL on a phone.
2. Test the countdown, venue map link and Google Calendar button.
3. Generate a QR code pointing to the final public URL.
4. Scan the printed proof before printing the full invitation batch.

## Important
Check the names, date, time and venue before publishing or printing the QR code.
