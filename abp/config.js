/*
 * ABP FAMILY LAUNCHER: the only file you need to edit for ABP Family.
 * (The main Anara Books link is in ../config.js. This one is separate.)
 *
 * APP_URL: paste the ABP Family web app link from Apps Script
 *          (Deploy > Manage deployments > Web app URL, ends with /exec).
 *
 * MODE:
 *   'auto'     full screen inside the launcher on Android / desktop,
 *              opens the app directly on iPhone / iPad (more reliable Google sign-in there).
 *   'frame'    always full screen inside the launcher.
 *   'redirect' always open the app directly (still from your home-screen icon).
 */
window.ABP_CONFIG = {
  APP_URL: 'PASTE_YOUR_ABP_FAMILY_APP_URL_HERE',
  MODE: 'auto'
};
