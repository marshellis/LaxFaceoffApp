# Store submission drafts

Drafts for the first public release of Lacrosse Faceoff Trainer. **Nothing here has been submitted.**
Written 2026-12-25 from the code at `0214b97` (version 1.1.0).

- [app-store.md](app-store.md): App Store listing, age rating, App Privacy answers, review notes
- [google-play.md](google-play.md): Google Play listing, content rating, Data safety, other declarations
- [privacy-policy.md](privacy-policy.md): privacy policy for this app alone (draft, not published)

## What the app does with data (checked in the code)

| Fact | Where |
|---|---|
| No accounts, ads, purchases, chat, location, contacts or links out of the app | no such code or dependency in `app/`, `src/`, `package.json` |
| Drill settings and practice history stay on the device | `src/storage/mmkv.ts`, `src/state/` |
| Voice/whistle recordings are saved as files on the device; nothing uploads them | `src/audio/customSoundFiles.ts`, `app/(tabs)/settings/record.tsx` |
| The microphone is asked for only on the Record screen | `app/(tabs)/settings/record.tsx` |
| **One thing does leave the device:** the update checker (`expo-updates`) contacts Expo with a random ID for this installation, app/update version details and, after a failed launch, error details. Expo also sees the IP address | `updates.url` in `app.json`; `EAS-Client-ID` in `node_modules/expo-updates` |

So "we collect nothing" would be wrong. The answers here follow
[Expo's own declaration guide](https://docs.expo.dev/eas-update/store-privacy-declarations/).

## Before submitting

Done in the code (needs a build made after this change):

- Settings > Help & About links to the privacy policy (Apple guideline 5.1.1(i)) and shows the real app version.
- The app no longer declares background audio on iPhone or a foreground service on Android. It stops the drill when
  it goes to the background, so it used neither. `expo-audio` and `react-native-audio-api` each add both by default:
  keep their options in `app.json`, and check with `npx expo config --type introspect` after upgrading either.

Still open:

1. **The privacy policy page** must be live at https://marshellis.com/privacy/lax-faceoff before submitting. Until
   then the link in the app shows a "not found" page. The page is in `marshellis/marshellis-site`.
2. **App icon.** `assets/icon.png` has white corners baked in and a small sparkle mark at bottom right that looks
   like an AI image tool's watermark. `adaptive-icon.png` is the same file, and `splash-icon.png` is Expo's
   placeholder. Choose a replacement, then make a new build: the icon is part of the build.

## Screenshots: not made

The Linux machine that wrote this has no iPhone simulator and no Android emulator, and a picture of the web
version would not be the real app. Needed:

| Store | Size | Count |
|---|---|---|
| App Store, iPhone 6.9" | 1320x2868 (1290x2796 also accepted) | 1 to 10 |
| App Store, iPad 13" (required because `supportsTablet` is true) | 2064x2752 or 2048x2732 | 1 to 10 |
| Google Play, phone | each side 320 to 3840 px; long side at most 2.3x the short side | 2 to 8 |
| Google Play, app icon | 512x512 PNG, up to 1 MB | 1 |
| Google Play, feature graphic | 1024x500, no transparency | 1 |

[Apple's size page](https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/)
is not consistent about whether a 6.3" set is also required; App Store Connect will say when uploading.

Ways to get real ones: an iPhone Pro Max with the TestFlight build, or a simulator build run in Xcode's
iPhone Pro Max and 13" iPad simulators. Shots to take: Home, drill choice, a drill running ("GO!"),
Practice Timing, Custom Sounds, Activity after a few real sessions. Dropping iPad support before the first
release would remove the iPad set.

## Only the account owner can answer

- Rights to `assets/sounds/down.wav`, `set.wav`, `whistle.mp3` and the icon: where did they come from?
- Price (drafted as free) and countries (drafted as all).
- Audience. Drafted as 13 and over and **not** Apple's Kids Category (see each store's file for why).
- Approval of the privacy policy text, and the support page address.
- The phone number for App Review and the public developer phone/address on Google Play.
- EU trader status, asked by both stores.
- Final yes on every answer: the account owner is the one declaring it.
