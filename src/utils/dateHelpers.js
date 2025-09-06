/**
 * Calculate Easter Sunday using the "Anonymous Gregorian algorithm" (Computus)
 */
export function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

/**
 * Get Maundy Thursday, Good Friday, Black Saturday, Easter Sunday for a year.
 */
export function getHolyWeekDates(year) {
  const easter = getEasterSunday(year);
  // create copies to avoid mutating original
  const make = (d) => new Date(easter.getFullYear(), easter.getMonth(), d);
  return {
    maundyThursday: new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 3),
    goodFriday:     new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 2),
    blackSaturday:  new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 1),
    easterSunday:   easter
  };
}

/**
 * Julian Day helpers for converting between jd <-> date (used in Meeus approximations)
 */
function jdToDate(jd) {
  // Converts Julian Day to JS Date (UTC-ish). We'll return a Date using the integer day.
  let Z = Math.floor(jd + 0.5);
  let F = jd + 0.5 - Z;
  let A = Z;
  if (Z >= 2299161) {
    let alpha = Math.floor((Z - 1867216.25) / 36524.25);
    A = Z + 1 + alpha - Math.floor(alpha / 4);
  }
  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);
  const day = B - D - Math.floor(30.6001 * E) + F;
  let month = (E < 14) ? E - 1 : E - 13;
  let year = (month > 2) ? C - 4716 : C - 4715;

  // We use Math.floor for the day-of-month
  return new Date(year, month - 1, Math.floor(day));
}

/**
 * Approximations for equinoxes/solstices using Jean Meeus truncated series
 * Good enough for holiday-type app (±1 day tolerance).
 *
 * All functions return a Date for that event in the given year.
 * These approximations are centered near the year 2000 and valid for ~1900-2100.
 */

export function getMarchEquinox(year) {
  const Y = (year - 2000) / 1000;
  const jd = 2451623.80984 + 365242.37404 * Y + 0.05169 * Y * Y - 0.00411 * Math.pow(Y, 3) - 0.00057 * Math.pow(Y, 4);
  return jdToDate(jd);
}

export function getJuneSolstice(year) {
  const Y = (year - 2000) / 1000;
  const jd = 2451716.56767 + 365241.62603 * Y + 0.00325 * Y * Y + 0.00888 * Math.pow(Y, 3) - 0.00030 * Math.pow(Y, 4);
  return jdToDate(jd);
}

export function getSeptemberEquinox(year) {
  const Y = (year - 2000) / 1000;
  const jd = 2451810.21715 + 365242.01767 * Y - 0.11575 * Y * Y + 0.00337 * Math.pow(Y, 3) + 0.00078 * Math.pow(Y, 4);
  return jdToDate(jd);
}

export function getDecemberSolstice(year) {
  const Y = (year - 2000) / 1000;
  const jd = 2451900.05952 + 365242.74049 * Y - 0.06223 * Y * Y - 0.00823 * Math.pow(Y, 3) + 0.00032 * Math.pow(Y, 4);
  return jdToDate(jd);
}

export function getLastMondayOfAugust(year) {
  // August is month index 7. Start at Aug 31 and walk backwards to Monday (1).
  const d = new Date(year, 7, 31);
  while (d.getDay() !== 1) {
    d.setDate(d.getDate() - 1);
  }
  return d;
}
