# Tank Duel

A turn-based artillery game for Android. Two tanks trade shots across terrain that breaks apart; each side gets ten shells and the highest score wins. Play against the CPU (Rookie, Regular or Ace), a second player on the same phone, or another phone over Bluetooth, on 53 battlefields with 68 weapons. Matches earn coins, ranks, stars, medals and tank paint, and open harder battlefields.

## Install

Open the latest entry under **Releases**, download `TankDuel.apk` on an Android phone (Android 6 or newer) and open it. Android will ask you to allow installs from your browser the first time.

## How it is built

The game is plain canvas and JavaScript with no dependencies. Its source lives in `web/`, split by concern:

| File | What it holds |
| --- | --- |
| `01-core.js` | constants, helpers, shared state, glow sprites |
| `02-weapons.js` | the 68 weapons, their points (`PTS`), classes, the art for each shell, trails |
| `03-scenes.js` | the 53 battlefields, backdrop painters, plants, creatures, weather |
| `04-audio.js` | synthesised sound: layered building blocks (supersonic crack, sub-bass thump, debris, bomb whistle, charge hum, crackle, pops, metal, rock, water, fire) and a launch and impact recipe for every weapon; haptics |
| `05-world.js` | terrain generation and rendering, match setup |
| `06-game.js` | effects, damage, projectile physics, lasting effects, the CPU player |
| `07-render.js` | drawing a frame |
| `07b-rewards.js` | the saved profile: coins, ranks, stars, daily reward, missions, medals, tank paint, tiers and unlocks, per-battlefield goals, the profile screen |
| `07d-controls.js` | the aiming sliders and the Controls & HUD settings |
| `07c-net.js` | two-phone play: the message protocol, per-turn state sync and the Bluetooth screens |
| `08-ui.js` | controls, menus, place picker, main loop |

`python3 tools/build_web.py` joins them into one self-contained page, `app/src/main/assets/index.html`, which is committed. The Android app is a thin full-screen landscape wrapper around that page (`MainActivity.java`) that adds haptics, immersive mode, back-button and pause handling, and the Bluetooth link. The version people see is the one line in `VERSION`.

Every push to `main` runs `.github/workflows/build-apk.yml`, which rebuilds the page, builds a signed APK and publishes it as the release named after `VERSION` (a later build of the same version replaces that release's APK). To build locally, open the folder in Android Studio, or run:

```
python3 tools/build_web.py
./gradlew assembleRelease
```

The APK lands in `app/build/outputs/apk/release/`. Local builds are signed with the debug key; CI builds use a key held in the Actions cache. Either is fine for installing directly, and neither is a Play Store upload key.

To try the game without building, open `app/src/main/assets/index.html` in any browser.

## Adding content

A battlefield is one `mkScene(...)` entry in `03-scenes.js`: sky colours, sun or moon, backdrop layers, ground palette, plants, creatures, weather, a sky event, terrain shape, gravity and maximum wind. A weapon is one entry in `WEAPONS` plus a `drawShell` case for its art, a `VOICE` and a `HIT` entry in `04-audio.js` for its sound; behaviour comes from flags such as `split`, `bounce`, `homing` or `pool`, handled in `06-game.js`.

## The myth pack

Twenty weapons and twenty battlefields are drawn from Norse, Greek, Egyptian and Arthurian legend: Mjölnir, Gungnir, Gjallarhorn, the Aegis, Medusa's Gaze, the Eye of Ra, Excalibur and others, fought over at Valhalla, Bifröst, Mount Olympus, the River Styx, Giza, Camelot and more. The names and stories are the old public-domain ones, and the art follows historical forms (a Viking-age hammer pendant, a vase-painter's thunderbolt, a winged sun disc) rather than any modern film or comic design.

## Hero weapons

Nine original weapons in the spirit of comic-book powers, with our own names and looks: **Smashed** (a seismic slam: wide crater, rock spikes, about 125 points), **WebShot** (a web volley that pins the tank so it cannot move on its next turn), **Arc Core** (a held heat beam that burns straight through the ground, 120 points), **Alloy Volley** (ten piercing arrows), **Ricochet Disc** (a steel disc that rebounds for up to three hits, 50 points each), **Thunder Strike**, **Kinetic Claws**, **Portal Drop** and **Sonic Pulse**.

The Twister is now the **F5 Tornado**: a towering funnel that tears up the ground, throws a tank it reaches high into the air, and lets it come down where it will. The landing hurts, and the thrower earns bonus points for every second of air time.

## Points

Every hit is worth 1 to 500 points, set per weapon in `PTS`: light shells 20–30, multi-hit weapons per hit, heavy and special weapons about 120, and the biggest (the Titan, the Orbital Lance, a tornado throw) 300–500. A blast that only clips a tank pays the same share of its points as of its damage. On screen the damage shows as a red number on the tank that took it, the points as a smaller "+N" in the scorer's colour above it, and the score counter at the top counts up. Goals, stars, missions and medals are all scaled to match (`PK` in `01-core.js`).

## Controls and HUD

Angle and power are set with touch sliders; the − and + at each end nudge by one, and dragging on the battlefield still aims. The Controls & HUD screen (main menu, and the in-match menu) changes the layout (side-docked, swapped hands, both on the left or right, bottom compact, or custom, by dragging the sliders in the live preview), the size (70–130%), opacity (20–100%), accent colour and design (Tactical, Glass, Neon, Arcade). Settings are saved on the phone. Custom positions stay near the edges, and the battlefield is sized so that no layout covers a tank or playable ground.

## Weapon loadout

After you pick a battlefield, a loadout screen lets you choose the ten weapons you will carry, from all 68. Tap to add or remove (they are fired from the list in the order you picked), Random fills ten, Clear empties the list, and Start begins the match. Empty slots are filled at random, so leaving it blank gives the old random set. In a two-player game each player chooses in turn, and the CPU always draws at random. "My loadout" on the main menu saves a loadout without starting a match, and the choice is remembered on the phone. Over Bluetooth each phone brings its own saved loadout: the host picks theirs after choosing the battlefield, and the guest's is sent when it joins.

## Weapon classes and damage

Every weapon belongs to one of eight classes, and each class deals damage its own way and answers the weather its own way (`CLASSES` in `02-weapons.js`). Heavy weapons do full damage across a wide core and always clip anything inside the blast; cluster weapons make many small hits that fall away sharply; crawlers do full damage on contact; energy weapons are close to all-or-nothing; burners hit lightly and keep burning; tactical weapons hit lightly and leave an effect. The Armory shows each weapon's class and its top damage.

When a shot lands, the number on the tank is the damage it took (several hits in quick succession add up into one number), and the points it is worth count up in the scorer's counter at the top.

## Weather

Wind is shown on a scale of 1 to 100 with an arrow for its direction. It changes every turn, usually drifting from where it was and now and then swinging round in a fresh gust. Where it can rain, rain has its own 0 to 100 readout beside the wind and builds and eases the same way.

Wind pushes a shell sideways; rain drags it and pulls it down, so shots fall short. How much depends on the class: heavy shells are pushed least by wind and held back most by rain, light cluster shells and slow rockets drift furthest, and energy weapons (the Laser, the Orbital Lance and the rest of that class) ignore both. The aim guide and the CPU use the same physics as the real shot.

Once rain reaches 50 it is a thunderstorm, and between turns lightning may strike: usually open ground, leaving a small crater and a scorch mark, sometimes a tank, which takes 8 to 14 damage (half of it goes to the other side as points). Each battlefield has its own ceilings for wind and rain; the two airless battlefields have neither.

## Difficulty tiers

The battlefields are split into Easy (17), Normal (18) and Hard (18), listed in `TIEROF` in `03-scenes.js`. The tier shapes the ground: Easy has gentle slopes and a level shelf under each starting position; Hard has steeper ground, one or two chasms between the tanks and often a spire in the way. It also sets the weather ceilings, so there are no thunderstorms on Easy and Hard is never calm.

Easy is open from the start. Normal opens after wins on four different Easy battlefields, and Hard after wins on six different Normal ones; the picker shows the count. Wins against the CPU and over Bluetooth both count. Random, and the daily featured battlefield, only ever pick from what is unlocked.

## Player profile and goals

The profile screen (main menu) shows lifetime figures: total points, damage dealt, matches played and won, win rate, best score, rank, coins, stars, medals and tank paints. Every match adds its points and damage. Every battlefield has three goals, each paying coins once: First Victory, a High Score (140 on Easy, 170 on Normal, 200 on Hard) and 3-Star Mastery. They are listed in the profile and counted on each battlefield card.

## Bluetooth play

Two phones, each with the game open. One taps Bluetooth, then Host game; the other taps Bluetooth, then Join game, and picks the host from the list (paired phones are listed straight away, others as they are found). The host chooses the battlefield and the match starts on both screens; the host is the left-hand tank.

How it works: `MainActivity` opens a plain RFCOMM socket (the host listens, the guest connects) and carries text lines between the two pages. The pages do the rest (`07c-net.js`). Both build the same battlefield from the same seed at the same world size, and the simulation is deterministic: it advances in fixed steps and everything that affects a shot draws from one seeded stream. So only inputs cross the link (aim, weapon choice, moves and the shot), and to be safe the host also sends its full state at the start of every turn for the guest to adopt. If the link drops, both phones say so and offer the way back to the menu.

Permissions: on Android 12 and later the app asks for Nearby devices when you first host or join. On Android 11 and earlier, finding a phone that is not already paired needs Location to be allowed and switched on, because that is how those versions gate Bluetooth searches; paired phones can connect without it. Nothing but the match travels over the link.

## Rewards

Matches against the CPU or over Bluetooth pay coins and experience. Experience raises your rank through fifteen titles; a win earns one to three stars for that battlefield (three for a crushing win, or any clear win over an Ace CPU). There is a daily reward that grows over a seven-day streak, three missions a day, 23 medals, one featured battlefield a day that pays double, and a garage of tank paints bought with coins or unlocked by rank, stars and medals. All of it is saved on the device only; nothing is sold and nothing is sent anywhere.

## Landscape only

The game has one layout, and it is landscape. The Android app locks its window to landscape (either way up) in the manifest and again in `MainActivity`, and opts out of split-screen. In a browser held upright, the page turns itself a quarter turn so it still reads as landscape with the phone held sideways. The world takes the screen's shape, from narrow 16:9 phones through ultra-wide ones to 4:3 tablets, and the controls are always laid out inside the battlefield.

## Controls

- Drag on the battlefield to aim roughly; use the angle and power buttons for fine adjustment.
- Choose a battlefield before each match, or Random for a different unlocked one every time. Each has its own weather and gravity.
- Pick a shell from the bar at the bottom, check the wind and rain, then press FIRE. The Armory on the main menu lists every weapon.
- Each tank can move four times per match.

`tools/make_icons.py` regenerates the launcher icons.
