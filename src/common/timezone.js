/**
 * Offline Timezone & Daylight Saving Time (DST) Resolver
 * Pure ES6 with zero external dependencies for embedded Xiaomi Vela RTOS
 */

import { CITIES } from './cities.js';

/**
 * Find the day-of-month for the last occurrence of a given weekday in a month.
 * @param {number} year Full year (e.g. 2026)
 * @param {number} monthIndex 0-based month (0 = Jan, 11 = Dec)
 * @param {number} weekday 0 = Sun, 1 = Mon, ..., 6 = Sat
 * @returns {number} Day of month (1..31)
 */
export function getLastWeekdayOfMonth(year, monthIndex, weekday) {
  const lastDayDate = new Date(Date.UTC(year, monthIndex + 1, 0));
  const lastDay = lastDayDate.getUTCDate();
  const lastWeekday = lastDayDate.getUTCDay();
  const diff = (lastWeekday - weekday + 7) % 7;
  return lastDay - diff;
}

/**
 * Find the day-of-month for the nth occurrence of a given weekday in a month.
 * @param {number} year Full year (e.g. 2026)
 * @param {number} monthIndex 0-based month (0 = Jan, 11 = Dec)
 * @param {number} weekday 0 = Sun, 1 = Mon, ..., 6 = Sat
 * @param {number} nth 1-based occurrence (e.g. 1 for 1st, 2 for 2nd)
 * @returns {number} Day of month (1..31)
 */
export function getNthWeekdayOfMonth(year, monthIndex, weekday, nth) {
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const offset = (weekday - firstWeekday + 7) % 7;
  return 1 + offset + (nth - 1) * 7;
}

/**
 * Determine whether Daylight Saving Time (+1h) is active on a given calendar date.
 * @param {string} dstRule Rule identifier ('egypt', 'eu', 'us', 'none')
 * @param {Date} [date] Reference date (defaults to now)
 * @returns {boolean}
 */
export function isDstActive(dstRule, date = new Date()) {
  if (!dstRule || dstRule === 'none') return false;

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const dayStamp = Date.UTC(year, month, day);

  if (dstRule === 'egypt') {
    // Egypt DST: starts last Friday of April (month 3), ends end of last Thursday of October (month 9)
    const startDay = getLastWeekdayOfMonth(year, 3, 5);
    const endDay = getLastWeekdayOfMonth(year, 9, 4);
    const startStamp = Date.UTC(year, 3, startDay);
    const endStamp = Date.UTC(year, 9, endDay);
    return dayStamp >= startStamp && dayStamp <= endStamp;
  }

  if (dstRule === 'eu') {
    // UK / EU DST: starts last Sunday of March (month 2), ends last Sunday of October (month 9)
    const startDay = getLastWeekdayOfMonth(year, 2, 0);
    const endDay = getLastWeekdayOfMonth(year, 9, 0);
    const startStamp = Date.UTC(year, 2, startDay);
    const endStamp = Date.UTC(year, 9, endDay);
    return dayStamp >= startStamp && dayStamp < endStamp;
  }

  if (dstRule === 'us') {
    // North America DST: starts 2nd Sunday of March (month 2), ends 1st Sunday of November (month 10)
    const startDay = getNthWeekdayOfMonth(year, 2, 0, 2);
    const endDay = getNthWeekdayOfMonth(year, 10, 0, 1);
    const startStamp = Date.UTC(year, 2, startDay);
    const endStamp = Date.UTC(year, 10, endDay);
    return dayStamp >= startStamp && dayStamp < endStamp;
  }

  return false;
}

/**
 * Infer DST rule from geographic coordinates (used for GPS locations).
 * @param {number} latitude
 * @param {number} longitude
 * @returns {string}
 */
export function inferDstRule(latitude, longitude) {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return 'none';
  }
  if (latitude >= 22 && latitude <= 31.7 && longitude >= 24.7 && longitude <= 36.9) {
    return 'egypt';
  }
  if (latitude >= 49.9 && latitude <= 60.9 && longitude >= -8.6 && longitude <= 1.8) {
    return 'eu';
  }
  return 'none';
}

/**
 * Format numeric UTC offset into a human-readable string (e.g. 'UTC+2', 'UTC+0', 'UTC+5:30').
 * @param {number} offset
 * @returns {string}
 */
export function formatUtcOffset(offset) {
  if (typeof offset !== 'number' || isNaN(offset)) return 'UTC+0';
  const sign = offset >= 0 ? '+' : '-';
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const mins = Math.round((abs - hours) * 60);
  if (mins === 0) {
    return `UTC${sign}${hours}`;
  }
  const minStr = mins < 10 ? `0${mins}` : `${mins}`;
  return `UTC${sign}${hours}:${minStr}`;
}

/**
 * Resolve effective timezone offset and metadata from user settings and date.
 * @param {Object} settings
 * @param {Date} [date]
 * @returns {Object}
 */
export function resolveTimezone(settings, date = new Date()) {
  if (settings && settings.timezoneMode === 'manual' && typeof settings.manualTimezone === 'number') {
    const manualOffset = settings.manualTimezone;
    return {
      offset: manualOffset,
      baseTimezone: manualOffset,
      isDst: false,
      dstRule: 'none',
      mode: 'manual',
      label: `${formatUtcOffset(manualOffset)} (Manual)`
    };
  }

  let baseTimezone;
  let dstRule = 'none';
  let matchedCity = null;

  if (settings && settings.locationMode !== 'gps') {
    matchedCity = CITIES.find(c =>
      (settings.selectedCityId && c.id === settings.selectedCityId) ||
      (settings.cityName && c.name.toLowerCase() === settings.cityName.toLowerCase())
    );
  }

  if (matchedCity) {
    baseTimezone = matchedCity.timezone;
    dstRule = matchedCity.dstRule || 'none';
  } else {
    const lon = settings && typeof settings.longitude === 'number' ? settings.longitude : null;
    if (lon !== null) {
      baseTimezone = Math.round(lon / 15.0);
    } else if (settings && typeof settings.timezone === 'number') {
      baseTimezone = settings.timezone;
    } else {
      baseTimezone = 0;
    }
    dstRule = (settings && settings.dstRule && settings.dstRule !== 'none')
      ? settings.dstRule
      : inferDstRule(settings ? settings.latitude : undefined, lon);
  }

  const isDst = isDstActive(dstRule, date);
  const offset = baseTimezone + (isDst ? 1 : 0);

  let statusText = 'Auto';
  if (dstRule !== 'none') {
    statusText = isDst ? 'Auto • Summer' : 'Auto • Winter';
  }

  return {
    offset,
    baseTimezone,
    isDst,
    dstRule,
    mode: 'auto',
    label: `${formatUtcOffset(offset)} (${statusText})`
  };
}
