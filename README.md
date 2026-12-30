# Scroll the Quran — Expo starter (v0.2)

A dark emerald/gold React Native + Expo starter for iOS and Android.

## Run locally

1. Install Node.js (LTS).
2. In this folder run:

   ```bash
   npm install
   npx expo install --fix
   npx expo start
   ```

3. Scan the QR code with Expo Go, or press `i` / `a` for a simulator/emulator.

## Included

- Home verse feed with next/previous navigation
- English, French, Spanish and Arabic interface translation choices
- Quran sample library with search
- Local in-memory bookmarks
- Listen screen and `expo-audio` playback hook
- Dark emerald/gold styling
- Background audio configuration

## Important content and audio note

This is a functioning UI starter, **not yet a complete Quran app**. The three sample entries are demonstration content only. The Listen screen intentionally remains disabled until a verified recitation URL is added to a verse's `audioUrl` field.

Before public release:
- Integrate a reputable Quran text API or licensed verified dataset.
- Verify every Arabic character, verse boundary, translation, transliteration and attribution.
- Check translation and recitation licensing / redistribution terms.
- Add API error handling, offline caching, persistent local bookmarks, accessibility and tests.
- Keep the original Arabic text unchanged; translations should be clearly labeled as interpretations of meaning.

## Next engineering milestone

Connect the full Quran catalogue (114 surahs), licensed translations and a recitation provider. Then implement vertical swipe paging and persistent offline bookmarks.
