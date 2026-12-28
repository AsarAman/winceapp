# Wince
Paint what pain feels like, play it, and hand it to a doctor. Plain HTML, CSS and JS in `www/`, wrapped for phones with Capacitor.

- `www/body.js`: body shape, place lookup, the eight animated brushes
- `www/words.js`: five languages, sentence builder, emergency signs
- `www/app.js`: painting, sound and vibration, card, diary

Set up: `npm install`. To try it, open `www/index.html` in a browser.

Check: `node check.js` (needs Playwright). Android: `npx cap sync android && cd android && ./gradlew assembleDebug` (needs the Android SDK).
iPhone: `npm i @capacitor/ios@7 && npx cap add ios` on a Mac with Xcode.

Before any store release: have a clinician and native speakers review the wording, emergency signs and translations.
