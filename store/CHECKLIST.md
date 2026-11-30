# Tank Duel: Google Play release checklist

Everything in this folder is ready to upload. What is *not* done, because only you can do it, is marked **YOU**.

## What is in the package
| Path | What it is |
|---|---|
| `release/TankDuel.aab` | The signed app bundle for Play Console (version 1.3.2, targets Android 16 / API 36, minSdk 24) |
| `release/TankDuel.apk` | Same build as a phone-installable APK for your own testing |
| `graphics/` | 512 px icon, 1024×500 feature graphic, 8 phone, 5 7-inch tablet and 8 10-inch tablet screenshots |
| `listing/` | Title, short and full description, release notes, listing table |
| `legal/` | Privacy policy (HTML), Data safety answers, content-rating answers, target-audience and declaration answers |

Signing certificate SHA-256 of the bundle:
`B5:E5:CA:C4:81:CB:FD:11:62:D9:00:05:9B:46:64:90:66:AF:9B:01:89:30:19:5C:30:80:EC:57:DC:E0:ED:D3` (valid until 2054)

## Steps
1. **YOU: Play developer account.** Pay the one-time registration fee and verify your identity. Note the rule in step 7 that depends on the account type.
2. **YOU: host the privacy policy.** In the GitHub repository go to Settings → Pages → Source "Deploy from a branch" → branch `main`, folder `/docs`. The page appears at https://upamanyu92.github.io/Tank_dual/ within a few minutes. Open it to check, and add your support email to the Contact section of `docs/index.html` if you want one there.
3. **YOU: create the app.** Play Console → Create app: name "Tank Duel: Artillery Battle", Default language English (United States), App, Free, accept the declarations.
4. **Set up the app** (Dashboard → Set up your app). Copy answers from `legal/`: Privacy policy URL, App access, Ads, Content rating, Target audience, Data safety, then the listing from `listing/` and the graphics from `graphics/`.
5. **Upload the bundle.** Testing → Closed testing → Create track → Create new release → upload `release/TankDuel.aab`. Accept **Play App Signing** when asked (it is the default for bundles). Paste the release notes. The first upload registers the bundle's signing certificate as your *upload key*.
6. **Countries.** Choose countries and regions, then save and send for review.
7. **Personal accounts created after 13 November 2023:** Google requires a closed test with at least 12 testers who stay opted in for 14 continuous days before you can apply for production access. Open testing does not count. Organisation accounts are exempt. When the 14 days are done, use "Apply for production" on the Dashboard. After the closed test, create a Production release with the same or a newer bundle.
8. **Each later update:** push to `main`. The workflow builds a new `TankDuel.aab` and attaches it to the GitHub release. Each build gets a higher versionCode automatically, which Play requires.

## Things to know
- **Target API:** new apps and updates must target Android 16 (API 36) since 31 August 2026. This build does. Re-check the requirement each summer.
- **Upload key safety.** The signing key currently lives only in the GitHub Actions cache. GitHub deletes caches that have gone 7 days without a build, and a new key would then be generated. With Play App Signing that is recoverable (Play support can reset the upload key), but to avoid it: create your own keystore with `keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`, back it up somewhere safe, then add four repository secrets (Settings → Secrets and variables → Actions): `ANDROID_KEYSTORE_BASE64` (the file in base64), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. The workflow uses them automatically. Do this *before* your first Play upload if you want that key to be the registered one. Never commit the keystore.
- **Screenshots** were captured from the game's web build at the right pixel sizes, which is what the Android app displays inside its WebView. You may swap in screenshots from a real phone. The game has not been tested on a physical device, and Bluetooth between two real phones is untested, so use the closed test to find out.
- **Android 16 changes handled in this build:** Back gesture (predictive back callback), immersive mode, and the opt-out that keeps the landscape lock on tablets. Not verified on an Android 16 device.
- **Play pre-launch report:** Play runs the bundle on test devices after upload and lists crashes. Read it before promoting.
- **IP:** the app uses public-domain myth names and original hero weapons. No Marvel, DC or other trademarked characters appear in the icon, screenshots or listing text.

## Release workflow
- **Push to `main`** runs "Build APK": a sideload APK (and a test bundle) signed with the cached key. Do not upload these to Play.
- **Play releases** use "Release build (Google Play)": Actions → that workflow → Run workflow (or push a tag such as `play-1.3.2`). It needs the secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`, stops with a clear error if one is missing, and publishes `TankDuel-<version>.aab` and `.apk` to a GitHub release named `play-v<version>`. Its version code is the commit count plus 100, so it always rises.
- Raise the number in the `VERSION` file before each new Play release. A new Play upload must have a higher version code than the last one uploaded.
