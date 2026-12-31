# Lampa Cinema UI

A lightweight Lampa / Lampa.NX visual redesign for the main menu, header, home rows, cards, details, search, dialogs, lists, and player. It avoids CSS custom properties for compatibility with older TV web engines and adds no external assets, polling, or blur effects.

## Install

Add this URL in Lampa's **Settings → Extensions → Add plugin**:

`https://cdn.jsdelivr.net/gh/bbbbnfhfbrvfv/lampa_premium777@62bd9ee212206ff03ed6993a4daf56def9d11fe9/Larry_ua.js`

Open **Settings → Cinema UI** for independent main-menu and top-panel colors, opacity, borders, spacing, icons, shadows, poster-focus corner color and thickness, and poster quality controls. Enable **Show plugin quality on movie posters** to display quality labels provided by Lampa plugins on movie cards. The badge appears only when a provider includes quality data for that movie; the theme does not query providers or add background work. The app background can stay on your selected theme instead of using colors from the focused poster. Existing options include 20 accent colors and 30 dark background themes.

Color settings show a live swatch next to the selected value inside Settings, so you can preview the accent, background, menu, header, and focus-corner colors without leaving the settings screen.

Poster quality defaults to Lampa's highest standard TMDB size (`w500`); changing it updates Lampa's poster-quality setting. Reload the app to refresh posters already on screen.

The plugin changes presentation only; it does not replace Lampa navigation or playback behavior.