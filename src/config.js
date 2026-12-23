// Christmas theme (Santa hat on the logo + falling snow)
//   "auto" -> only from December 1 to January 6, then it switches itself off
//   true   -> always on
//   false  -> always off
export const CHRISTMAS = "auto";

export function isChristmas(now = new Date()) {
  if (CHRISTMAS === true) return true;
  if (CHRISTMAS === false) return false;
  const month = now.getMonth(); // 0 = January
  return month === 11 || (month === 0 && now.getDate() <= 6);
}

// ---------------------------------------------------------------------------
// Text shown while a file is taken in ("Loading your video.. 40%"). Nothing is uploaded anywhere.
export const LOAD_VERB = "Loading";

// Biggest files the browser can handle comfortably (they are processed in the device's memory)
export const MAX_IMAGE_MB = 100;
export const MAX_VIDEO_MB = 700;

// Contact page (a website without a server cannot send e-mails by itself):
//  1) CONTACT_FORM_URL: a free form service such as Formspree or Web3Forms. Leave "" to skip.
//  2) otherwise the visitor's own mail app opens with the message, addressed to CONTACT_EMAIL.
export const CONTACT_EMAIL = "your-email@example.com";
export const CONTACT_FORM_URL = "";
