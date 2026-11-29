# Tank Duel

A turn-based artillery game for Android. Two tanks trade shots across terrain that breaks apart; each side gets ten shells and the highest score wins. Play against the CPU (easy, normal, hard) or a second player on the same phone, on any of 33 battlefields with 39 weapons.

## Install

Open the latest entry under **Releases**, download `TankDuel.apk` on an Android phone (Android 6 or newer) and open it. Android will ask you to allow installs from your browser the first time.

## How it is built

The game is plain canvas and JavaScript with no dependencies. Its source lives in `web/`, split by concern:

| File | What it holds |
| --- | --- |
| `01-core.js` | constants, helpers, shared state, glow sprites |
| `02-weapons.js` | the 39 weapons, the art for each shell, trails |
| `03-scenes.js` | the 33 battlefields, backdrop painters, plants, creatures, weather |
| `04-audio.js` | synthesised sound and haptics |
| `05-world.js` | terrain generation and rendering, match setup |
| `06-game.js` | effects, damage, projectile physics, lasting effects, the CPU player |
| `07-render.js` | drawing a frame |
| `08-ui.js` | controls, menus, place picker, main loop |

`python3 tools/build_web.py` joins them into one self-contained page, `app/src/main/assets/index.html`, which is committed. The Android app is a thin full-screen landscape wrapper around that page (`MainActivity.java`) that adds haptics, immersive mode, and back-button and pause handling.

Every push to `main` runs `.github/workflows/build-apk.yml`, which rebuilds the page, builds a signed APK and publishes it as a release. To build locally, open the folder in Android Studio, or run:

```
python3 tools/build_web.py
./gradlew assembleRelease
```

The APK lands in `app/build/outputs/apk/release/`. Local builds are signed with the debug key; CI builds use a key held in the Actions cache. Either is fine for installing directly, and neither is a Play Store upload key.

To try the game without building, open `app/src/main/assets/index.html` in any browser.

## Adding content

A battlefield is one `mkScene(...)` entry in `03-scenes.js`: sky colours, sun or moon, backdrop layers, ground palette, plants, creatures, weather, a sky event, terrain shape, gravity and maximum wind. A weapon is one entry in `WEAPONS` plus a `drawShell` case for its art; behaviour comes from flags such as `split`, `bounce`, `homing` or `pool`, handled in `06-game.js`.

## Landscape only

The game has one layout, and it is landscape. The Android app locks its window to landscape (either way up) in the manifest and again in `MainActivity`, and opts out of split-screen. In a browser held upright, the page turns itself a quarter turn so it still reads as landscape with the phone held sideways. The world takes the screen's shape, from narrow 16:9 phones through ultra-wide ones to 4:3 tablets, and the controls are always laid out inside the battlefield.

## Controls

- Drag on the battlefield to aim roughly; use the angle and power buttons for fine adjustment.
- Choose a battlefield before each match, or Random for a new one every time. Each has its own weather, wind and gravity.
- Pick a shell from the bar at the bottom, check the wind, then press FIRE. The Armory on the main menu lists every weapon.
- Each tank can move four times per match.

`tools/make_icons.py` regenerates the launcher icons.
