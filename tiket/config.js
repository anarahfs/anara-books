/*
 * TICKET SALES LAUNCHER — the only file you need to edit for the ticket app.
 * (The main Anara Books link is in ../config.js. This one is separate.)
 *
 * APP_URL: paste the ticket app's web app link from Apps Script
 *          (Deploy → Manage deployments → Web app URL, ends with /exec).
 *
 * MODE:
 *   'auto'     — full screen inside the launcher on Android / desktop,
 *                opens the app directly on iPhone / iPad (more reliable Google sign-in there).
 *   'frame'    — always full screen inside the launcher.
 *   'redirect' — always open the app directly (still from your home-screen icon).
 */
window.TIKET_CONFIG = {
  APP_URL: 'https://script.google.com/macros/s/AKfycbz9xiNBY_49SwXhy-UOogiaEqaVU1-FS4TX_5300cvfjkP7sd1OPWJ89a_HAOQx9J8/exec',
  MODE: 'auto'
};
