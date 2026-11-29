# Tank Duel

A turn-based artillery game for Android. Two tanks trade shots across terrain that breaks apart; each side gets ten shells and the highest score wins. Play against the CPU (easy, normal, hard) or a second player on the same phone.

## Install

Open the latest entry under **Releases**, download `TankDuel.apk` on an Android phone (Android 6 or newer) and open it. Android will ask you to allow installs from your browser the first time.

## How it is built

The game itself is one self-contained page, `app/src/main/assets/index.html`: canvas rendering, physics, synthesised sound and the on-screen controls. The Android app is a thin full-screen landscape wrapper around it (`MainActivity.java`) that adds haptics, immersive mode, and back-button and pause handling.

Every push to `main` runs `.github/workflows/build-apk.yml`, which builds a signed APK and publishes it as a release. To build locally, open the folder in Android Studio, or run:

```
./gradlew assembleRelease
```

The APK lands in `app/build/outputs/apk/release/`. Local builds are signed with the debug key; CI builds use a key held in the Actions cache. Either is fine for installing directly, and neither is a Play Store upload key.

To try the game without building, open `app/src/main/assets/index.html` in any browser.

## Controls

- Drag on the battlefield to aim roughly; use the angle and power buttons for fine adjustment.
- Pick a shell from the bar at the bottom, check the wind, then press FIRE.
- Each tank can move four times per match.

`tools/make_icons.py` regenerates the launcher icons.
