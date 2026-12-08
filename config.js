/*
 * ANARA BOOKS LAUNCHER — the only file you need to edit.
 *
 * APP_URL: paste your web app link from Apps Script
 *          (Deploy → Manage deployments → Web app URL, ends with /exec).
 *
 * MODE (no longer used — owner 8 Dec: the app always opens full screen; sign-in is an emailed code):
 *   'auto'     — full screen inside the launcher on Android / desktop,
 *                opens the app directly on iPhone / iPad (more reliable Google sign-in there).
 *   'frame'    — always full screen inside the launcher.
 *   'redirect' — always open the app directly (still from your home-screen icon).
 */
window.ANARA_CONFIG = {
  APP_URL: 'https://script.google.com/macros/s/AKfycbyTN9VzFhshYhI3HBm_FIIehIOUDzbMceEdOccfA4ncaIsNmsbwHAeKrCsOGjBbII_J/exec',
  MODE: 'auto'
};
