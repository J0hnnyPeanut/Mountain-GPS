# Lookout Pass Tracker

Shows your live GPS position on the Lookout Pass trail map and on a satellite photo, with no signal needed after setup.

## Put it on your phone
1. **Host it.** Location and offline mode only work over HTTPS. Create a GitHub repository, upload every file in this folder (keep them together), then turn on Settings > Pages > Deploy from a branch > main. Any static host works.
2. **Install it.** Open the page on your phone. iPhone: Safari > Share > Add to Home Screen. Android: Chrome menu > Add to Home screen.
3. **Download maps.** Open it from the Home Screen icon while you have signal, tap Menu > Download for offline, and check that the list says Saved.
4. **Test it.** Turn on airplane mode, reopen the app and play the demo run from the menu.

## Changing things
- `calibration.js`: points tying GPS to the resort's map image.
- `sw.js`: bump `VERSION` after editing any file, or phones keep the old copy.
- The trail map image is not included. The app downloads it from skilookout.com to your phone.
