# The Brahui app

The translator and dictionary as an Android app, made with Expo (React Native). It has its own screens, and shares the
website's translator, word search and easy spelling from `../src/lib`, so a rule is fixed in one place.

- **Words** are inside the app. `npm run data` makes them from the website's files. Once a day the app asks
  `/brahui-app/made.json` on the site whether they have changed, and if so fetches them for the next time it is opened.
- **Sounds** of the phrases, numbers and first words are inside the app. Every other sound is fetched when it is first
  played, and kept on the phone. When `CLIP_REV` changes, the app takes the remade sounds.
- **Sentences** with no stored sound are spoken by the site (`/api/brahui-voice`).
- The voice's licence is non-commercial (CC BY-NC 4.0), so the app must stay free and without ads until its maker agrees otherwise.

## Work on it

```bash
cd brahui-app
npm install
npm run web      # in a browser, to look at the screens
npm start        # on a phone with Expo
npm run check    # types
```

`node --test tests/brahui-android-app.test.mjs`, in the folder above, checks the words that go into it.

## Build it

GitHub builds it on every push that changes this folder (`.github/workflows/brahui-app.yml`), opens it on Android with
and without internet, and leaves the files on the run's page: `brahui-apk` for a phone and `brahui-play` for Google Play.

Before each upload to Google Play, raise `versionCode` by one in `app.json`. The package name is the one of the earlier
web wrapper in `../android`, so this app replaces it. Sign both with the same key.
