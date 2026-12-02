# PIXEL v1.4.1

Brand-only update from Grid v1.3.1. Keep the existing GitHub Pages URL, manifest ID, storage key and cache prefix. Export a backup before uploading all 13 files and using Force Refresh. Existing Grid backups remain compatible. iOS may retain the previous Home Screen icon/name; do not remove the installed app without a verified backup. The launch background uses the charcoal manifest theme; iOS controls its native launch presentation.

## Previous release history

# Grid v1.2.2

Presentation refinements: Connect Four board margins, distance-based drop, pulsing win highlights, stacked game cards, statistics dropdown, simplified Settings.

Export a backup before deployment. Upload all files to the repository root, wait for GitHub Pages, then use Settings > App updates > Force Refresh. Verify 1.2.2.

# Grid v1.1.0

A local-first iPhone arcade PWA with tic-tac-toe. Upload all files at the root of a GitHub repository, enable Pages from the main branch / root in Settings > Pages, then open the published HTTPS URL in Safari. Use Share > Add to Home Screen. Open once online and allow the offline cache to finish. Test airplane mode before relying on offline play.

Two default profiles are editable in Settings; additional profiles and guests are supported. Computer games use five adaptive levels, starting at level 2; difficulty changes after each block of four completed computer games. Local matches do not affect difficulty. X and O alternate starting each completed round. Local matches are shared between the two participating profiles, retaining their original X/O assignment when resumed. Session scores reset when the app process reloads. Guest matches count toward the registered player's local record. Sound and supported vibration are optional; iOS may not support vibration.

Export a JSON backup from Settings before changing hosting URL, clearing browser data, or updating. Backups are unencrypted and include all profiles, saved rounds and lifetime statistics. Restore replaces existing data after confirmation. Data is local to this browser/app installation, not synchronized. Keep the same Pages URL for updates. Service worker updates activate after old app windows close; increment the cache version for each release. No external dependencies. Engine is separate from UI; future games will need additional UI and persistence integration.

Settings > App updates checks version.json directly online. Force Refresh downloads application assets without clearing localStorage; session scores reset. For the first upgrade from v1.0.0, close all Grid windows and reopen online (the old version has no refresh button). Future releases must increment VERSION in app.js, version.json and CACHE in sw.js together. Upload all files, including version.json.

Version 1.1.0 checks for updates on launch without automatically reloading. Force Refresh waits for the selected service worker to activate and control the page before reloading. A failed check or refresh does not clear saved data.

## 1.1.0 gameplay
Choose a match format before starting a new game. Existing games resume; use Change match format to replace the current match. Best-of matches are first to a majority of wins; draws do not count toward that majority. Single rounds also count as matches when decisive. Streaks and match statistics start at this release because older aggregate records cannot reconstruct them. Existing round totals are retained. Adaptive engine unchanged. Back up before upgrading; physical iPhone testing is still required.

## v1.1.2
Compact viewport layout, paged settings/statistics, blue and green accents, revised CPU timing and difficulty, match format selection now applies to saved games after confirmation. Sound and haptic controls removed; legacy preference fields remain for backup compatibility. Back up before deploying. Settings > App updates contains update controls. Physical iPhone viewport, offline and update transitions require acceptance testing.

## v1.1.2
Gameplay-first responsive layout, blue X and green O, spring mark placement, winning tile highlights without a line. CPU uses level-specific optimal-move probabilities and a rolling 12-round window, reset after a level change; three losses in the last four rounds can lower difficulty sooner. Existing storage key and profile levels retained. Older versions may reject backups containing more than three recent outcomes. Browser/iPhone layout and offline migration require device acceptance testing.

## v1.1.3
Settings-only redesign: four dedicated sections, larger controls, back navigation and visible version. Gameplay engine and gameplay styling unchanged. Export a backup before updating. Device layout requires acceptance testing.

## v1.1.4
Home game selection visual refinement only. Existing game modes, match format controls and storage retained. CPU progress uses lifetime CPU wins and win percentage including draws.

## v1.2.0
Adds Connect Four (7 columns, 6 rows) with independent saved matches, statistics and adaptive difficulty. Choose a game on Home, then select opponent and match format. The original Tic-Tac-Toe engine is unchanged. Connect Four uses bounded iterative alpha-beta search and the same adaptive progression thresholds as Tic-Tac-Toe. Existing schema-1 backups load without Connect Four data; new backups include an additional cf namespace. Do not downgrade after playing Connect Four. Export a backup before updating. Upload all 11 files, including connect.js. Physical iPhone layout, service worker refresh and offline operation need device acceptance testing.

## v1.2.1
Connect Four board layout hotfix: explicitly use one outer grid row and six square slots per column. No gameplay or storage changes. Verify on iPhone after updating.

## v1.3.0 — Snake
Adds Classic, Endless and Relaxed Snake on a 24×24 board. Swipe on the board; tap Resume to begin. Five starting speeds, red food (+10), golden bonus (+50), independent profile/mode saves and lifetime/session statistics. Existing backups remain supported; new backups include Snake. Export a backup before upgrading. Upload all files in this release together. Settings layout is unchanged. Browser/device acceptance testing is recommended.

## v1.3.1 — Snake refinement
New games use 20×20; existing 24×24 saves remain playable at their original size until restarted. All modes wrap around; Classic and Endless now share rules, but retain separate records. Endless is the default. Starting speeds are 2–6 cells/sec, acceleration +1 every 10 red foods, capped at 10; Relaxed remains fixed. Golden food every five red foods for 15 seconds of active play. Retro movement, two-turn swipe buffer and compact Snake-only layout. Historical scores retained across rule changes. Export a backup before upgrading. Physical iPhone and full browser acceptance testing remain necessary.

## v1.4.2
Single animation clock, retained SVG segment nodes, subtle checkerboard, rounded segments and revised pointer input. Existing storage and game rules unchanged. Export a backup before updating.

## v1.5.0 — 2048
Classic 4×4, swipe controls, one undo, endless play after 2048, per-profile progress and statistics. Existing storage key and schema retained; older backups remain supported. Upload all files together. Export a backup before updating. Statistics include the current game in lifetime totals; restarting finalizes its results. Session totals include games finalized during the session. Test on iPhone before accepting the release.

## 1.6.0 Air Hockey
Upload all 17 files together. Export a backup first. Air Hockey supports local two-player and adaptive CPU, first to 5/7/10, direct paddle dragging, pause/resume, offline play and separate statistics. Physical multitouch and screen fit require device acceptance testing.

## 1.6.1
Air Hockey: half maximum puck speed, reduced paddle impulse, expanded grab radius, delayed and acceleration-limited CPU, level-one migration and new adaptive thresholds. Existing scores and statistics retained. Two-column game library. Export a backup before updating.

### v1.6.2
Air Hockey full-half touch, bounded shot speeds, swept paddle and wall collisions, revised CPU and adaptive migration. Home unchanged.

## v1.6.3
Corner bumpers, deadlock recovery, revised paddle acceleration and CPU tuning; shared pause overlay across five games. Back up before updating. Device acceptance testing required.
