# App icon and store graphics

Three options, drawn from scratch as SVG in the app's own colours (`src/theme/colors.ts`). **A** is the one in `assets/`.

![The three options as an iPhone icon, a round Android icon, and small](compare.png)

Each folder has the PNG and its SVG source:

| File | Use | Size |
|---|---|---|
| `icon` | `assets/icon.png`, App Store | 1024x1024, full square, no transparency |
| `adaptive` | `assets/adaptive-icon.png`, Android foreground | 1024x1024, transparent; the background is a colour in `app.json` |
| `splash` | `assets/splash-icon.png` | 1024x1024, transparent |
| `play-icon` | Google Play listing | 512x512, 32-bit |
| `play-feature` | Google Play feature graphic | 1024x500, no transparency |

To switch, copy that folder's first three PNGs into `assets/` and set `android.adaptiveIcon.backgroundColor` in
`app.json`: A and C `#1B365D`, B `#4CAF50`. The icon is part of the build, so a change needs a new build.
