import { PrayerEngine, METHODS, ASR_RULES } from '../src/common/prayer-engine.js';
import { calculateQiblaDirection, calculateDistanceToKaaba, computeNeedleAngle } from '../src/common/qibla.js';
import { getHijriDate } from '../src/common/hijri.js';
import { resolveTimezone, isDstActive, formatUtcOffset } from '../src/common/timezone.js';
import { CITIES } from '../src/common/cities.js';

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    console.error(`  [FAIL] ${message}`);
  }
}

console.log('=== TEST SUITE: Prayer Calculation Engine ===\n');

// 1. Test Riyadh Prayer Times (Umm al-Qura)
console.log('Test 1: Riyadh (Umm al-Qura Convention)');
const testDate = new Date(2026, 9, 6); // Oct 6, 2026
const engineUmmAlQura = new PrayerEngine({ method: 'UmmAlQura', asrRule: 'Standard' });
const riyadhTimes = engineUmmAlQura.calculate(testDate, 24.7136, 46.6753, 3);

console.log(`  Fajr:    ${riyadhTimes.fajr.timeStr}`);
console.log(`  Sunrise: ${riyadhTimes.sunrise.timeStr}`);
console.log(`  Dhuhr:   ${riyadhTimes.dhuhr.timeStr}`);
console.log(`  Asr:     ${riyadhTimes.asr.timeStr}`);
console.log(`  Maghrib: ${riyadhTimes.maghrib.timeStr}`);
console.log(`  Isha:    ${riyadhTimes.isha.timeStr}`);

// Check plausibility for Riyadh in early October:
// Fajr ~04:20-04:35, Sunrise ~05:40-05:55, Dhuhr ~11:40-11:50, Asr ~15:00-15:15, Maghrib ~17:35-17:45, Isha exactly 90 min after Maghrib
assert(riyadhTimes.fajr.hours === 4 && riyadhTimes.fajr.minutes >= 20 && riyadhTimes.fajr.minutes <= 40, 'Riyadh Fajr is between 04:20 and 04:40');
assert(riyadhTimes.dhuhr.hours === 11 && riyadhTimes.dhuhr.minutes >= 35 && riyadhTimes.dhuhr.minutes <= 55, 'Riyadh Dhuhr is between 11:35 and 11:55');
assert(riyadhTimes.maghrib.hours === 17 && riyadhTimes.maghrib.minutes >= 30 && riyadhTimes.maghrib.minutes <= 50, 'Riyadh Maghrib is between 17:30 and 17:50');

const ishaDiffMin = (riyadhTimes.isha.hours * 60 + riyadhTimes.isha.minutes) - 
                    (riyadhTimes.maghrib.hours * 60 + riyadhTimes.maghrib.minutes);
assert(ishaDiffMin === 90, 'Umm al-Qura Isha is exactly 90 minutes after Maghrib');

// 2. Test Asr Juristic Rule (Standard vs. Hanafi)
console.log('\nTest 2: Asr Juristic Differences (Standard vs Hanafi)');
const engineHanafi = new PrayerEngine({ method: 'Karachi', asrRule: 'Hanafi' });
const karachiHanafi = engineHanafi.calculate(testDate, 24.8607, 67.0011, 5);
const engineShafii = new PrayerEngine({ method: 'Karachi', asrRule: 'Standard' });
const karachiShafii = engineShafii.calculate(testDate, 24.8607, 67.0011, 5);

const shafiiAsrMin = karachiShafii.asr.hours * 60 + karachiShafii.asr.minutes;
const hanafiAsrMin = karachiHanafi.asr.hours * 60 + karachiHanafi.asr.minutes;
console.log(`  Shafi'i Asr: ${karachiShafii.asr.timeStr}`);
console.log(`  Hanafi Asr:  ${karachiHanafi.asr.timeStr}`);
assert(hanafiAsrMin > shafiiAsrMin, 'Hanafi Asr is later than Shafi\'i Asr');
assert(hanafiAsrMin - shafiiAsrMin >= 40 && hanafiAsrMin - shafiiAsrMin <= 75, 'Hanafi Asr is ~45-70 min after Standard Asr');

// 3. Test Cairo (Egyptian General Authority)
console.log('\nTest 3: Cairo (Egyptian Authority)');
const engineEgypt = new PrayerEngine({ method: 'Egypt', asrRule: 'Standard' });
const cairoTimes = engineEgypt.calculate(testDate, 30.0444, 31.2357, 3);
console.log(`  Fajr: ${cairoTimes.fajr.timeStr}, Dhuhr: ${cairoTimes.dhuhr.timeStr}, Maghrib: ${cairoTimes.maghrib.timeStr}`);
assert(cairoTimes.fajr.hours === 4 || cairoTimes.fajr.hours === 5, 'Cairo Fajr is valid');
assert(cairoTimes.maghrib.hours === 17 || cairoTimes.maghrib.hours === 18, 'Cairo Maghrib is valid');

// 4. Test Next Prayer & Countdown
console.log('\nTest 4: Next Prayer Determination');
const mockNow = new Date(Date.UTC(2026, 9, 6, 12, 0, 0) - (3 * 3600 * 1000)); // 12:00:00 Riyadh time (After Dhuhr, before Asr)
const nextInfo = engineUmmAlQura.getNextPrayer(riyadhTimes, mockNow);
console.log(`  Mock Time: 12:00:00`);
console.log(`  Current Prayer: ${nextInfo.currentPrayer.name}`);
console.log(`  Next Prayer:    ${nextInfo.nextPrayer.name} at ${nextInfo.nextPrayer.time.timeStr}`);
console.log(`  Countdown:      ${nextInfo.countdownStr}`);
console.log(`  Progress:       ${nextInfo.progressPercent}%`);

assert(nextInfo.currentPrayer.key === 'dhuhr', 'Current prayer at 12:00 is Dhuhr');
assert(nextInfo.nextPrayer.key === 'asr', 'Next prayer after 12:00 is Asr');
assert(nextInfo.totalDiffSec > 0, 'Countdown seconds is positive');
assert(nextInfo.progressPercent >= 0 && nextInfo.progressPercent <= 100, 'Progress percentage is valid');

// 5. Test Qibla Bearings
console.log('\nTest 5: Qibla Direction to Kaaba');
const riyadhQibla = calculateQiblaDirection(24.7136, 46.6753);
const cairoQibla = calculateQiblaDirection(30.0444, 31.2357);
const londonQibla = calculateQiblaDirection(51.5074, -0.1278);
const jakartaQibla = calculateQiblaDirection(-6.2088, 106.8456);

console.log(`  Riyadh to Kaaba:  ${riyadhQibla}° (expected ~245°-250° SW)`);
console.log(`  Cairo to Kaaba:   ${cairoQibla}° (expected ~135°-140° SE)`);
console.log(`  London to Kaaba:  ${londonQibla}° (expected ~118°-120° SE)`);
console.log(`  Jakarta to Kaaba: ${jakartaQibla}° (expected ~294°-296° NW)`);

assert(riyadhQibla >= 240 && riyadhQibla <= 255, 'Riyadh Qibla bearing is accurate');
assert(cairoQibla >= 130 && cairoQibla <= 145, 'Cairo Qibla bearing is accurate');
assert(londonQibla >= 115 && londonQibla <= 125, 'London Qibla bearing is accurate');
assert(jakartaQibla >= 290 && jakartaQibla <= 300, 'Jakarta Qibla bearing is accurate');

const riyadhDist = calculateDistanceToKaaba(24.7136, 46.6753);
console.log(`  Riyadh to Kaaba Distance: ${riyadhDist} km (expected ~790-870 km)`);
assert(riyadhDist >= 750 && riyadhDist <= 900, 'Distance calculation is accurate');

// 6. Test Hijri Date
console.log('\nTest 6: Hijri Date Converter');
const hijri = getHijriDate(new Date(2026, 9, 6)); // Oct 6, 2026
console.log(`  Gregorian: 2026-10-06`);
console.log(`  Hijri:     ${hijri.formattedEn} (${hijri.formattedAr})`);
assert(hijri.year >= 1447 && hijri.year <= 1449, 'Hijri year is plausible (~1448 AH)');
assert(hijri.day >= 1 && hijri.day <= 30, 'Hijri day is in 1..30');

// 7. Performance Benchmark
console.log('\nTest 7: Performance Benchmark (Calculation Speed on MCU scale)');
const iterations = 5000;
const start = Date.now();
for (let i = 0; i < iterations; i++) {
  engineUmmAlQura.calculate(testDate, 24.7136, 46.6753, 3);
}
const elapsedMs = Date.now() - start;
const avgUs = (elapsedMs / iterations) * 1000;
console.log(`  ${iterations} full calculations took ${elapsedMs} ms (Avg: ${avgUs.toFixed(2)} microseconds per calculation)`);
assert(avgUs < 100, 'Calculation executes in under 100 microseconds per call');

// 8. Test 12h AM/PM vs 24h Time Formatting
console.log('\nTest 8: 12-Hour (AM/PM) and 24-Hour Time Formatting');
const engine12h = new PrayerEngine({ method: 'UmmAlQura', timeFormat: '12h' });
const times12h = engine12h.calculate(testDate, 24.7136, 46.6753, 3);
console.log(`  12h Fajr:    ${times12h.fajr.timeStr} (period: ${times12h.fajr.period})`);
console.log(`  12h Dhuhr:   ${times12h.dhuhr.timeStr} (period: ${times12h.dhuhr.period})`);
console.log(`  12h Asr:     ${times12h.asr.timeStr} (period: ${times12h.asr.period})`);
console.log(`  12h Maghrib: ${times12h.maghrib.timeStr} (period: ${times12h.maghrib.period})`);
console.log(`  12h Isha:    ${times12h.isha.timeStr} (period: ${times12h.isha.period})`);

assert(times12h.fajr.timeStr.endsWith(' AM'), 'Fajr formatted with AM');
assert(times12h.asr.timeStr.endsWith(' PM'), 'Asr formatted with PM');
assert(times12h.maghrib.timeStr.endsWith(' PM'), 'Maghrib formatted with PM');
assert(times12h.fajr.period === 'AM', 'Fajr period property is AM');
assert(times12h.asr.period === 'PM', 'Asr period property is PM');

const engine24h = new PrayerEngine({ method: 'UmmAlQura', timeFormat: '24h' });
const times24h = engine24h.calculate(testDate, 24.7136, 46.6753, 3);
console.log(`  24h Asr:     ${times24h.asr.timeStr}`);
assert(!times24h.asr.timeStr.includes('AM') && !times24h.asr.timeStr.includes('PM'), '24h format contains no AM/PM');
assert(times24h.asr.timeStr.startsWith('15:'), '24h Asr starts with 15:');

// 9. Test Timezone & Automatic/Manual DST Resolution
console.log('\nTest 9: Timezone & Automatic/Manual DST Resolution');
const dec8 = new Date(2026, 11, 8); // Dec 8, 2026 (Egypt Winter Time UTC+2)
const jul1 = new Date(2026, 6, 1);  // Jul 1, 2026 (Egypt Summer Time UTC+3)

// Mit Ghamr & Cairo in Winter
const mitGhamrSettings = { locationMode: 'preset', selectedCityId: 'mit_ghamr', cityName: 'Mit Ghamr', timezoneMode: 'auto' };
const mitGhamrDec = resolveTimezone(mitGhamrSettings, dec8);
assert(mitGhamrDec.offset === 2 && mitGhamrDec.isDst === false, 'Mit Ghamr Dec 8 resolves to UTC+2 (Winter)');

const cairoDec = resolveTimezone({ locationMode: 'preset', selectedCityId: 'cairo', cityName: 'Cairo', timezoneMode: 'auto' }, dec8);
assert(cairoDec.offset === 2 && cairoDec.isDst === false, 'Cairo Dec 8 resolves to UTC+2 (Winter)');

// Verify Mit Ghamr Asr display and countdown alignment on Dec 8 at 14:00 EET (12:00 UTC)
const mitGhamrScheduleDec = engineEgypt.calculate(dec8, 30.7192, 31.2589, mitGhamrDec.offset);
console.log(`  Mit Ghamr Dec 8 Asr (tz=${mitGhamrDec.offset}): ${mitGhamrScheduleDec.asr.timeStr}`);
assert(mitGhamrScheduleDec.asr.hours === 14, 'Mit Ghamr Dec 8 Asr displays in 14:xx (02:xx PM)');
const nowAt2pmEet = new Date(Date.UTC(2026, 11, 8, 12, 0, 0)); // 14:00 EET (UTC+2)
const nextFrom2pmEet = engineEgypt.getNextPrayer(mitGhamrScheduleDec, nowAt2pmEet);
const expectedWaitSec = ((mitGhamrScheduleDec.asr.hours - 14) * 3600) + (mitGhamrScheduleDec.asr.minutes * 60);
assert(nextFrom2pmEet.nextPrayer.key === 'asr' && nextFrom2pmEet.totalDiffSec === expectedWaitSec, 'At 14:00 EET countdown matches displayed Asr time');

// Egypt DST 2026 transition boundaries (Last Friday of April = Apr 24; Last Thursday of October = Oct 29)
assert(isDstActive('egypt', new Date(2026, 3, 23)) === false, 'Egypt Apr 23, 2026 is Winter (DST inactive)');
assert(isDstActive('egypt', new Date(2026, 3, 24)) === true, 'Egypt Apr 24, 2026 is Summer (DST active)');
assert(isDstActive('egypt', new Date(2026, 9, 29)) === true, 'Egypt Oct 29, 2026 is Summer (DST active)');
assert(isDstActive('egypt', new Date(2026, 9, 30)) === false, 'Egypt Oct 30, 2026 is Winter (DST inactive)');
assert(resolveTimezone(mitGhamrSettings, jul1).offset === 3, 'Mit Ghamr Jul 1 resolves to UTC+3 (Summer)');

// Buraydah stays UTC+3 year-round
const buraydahSettings = { locationMode: 'preset', selectedCityId: 'buraydah', cityName: 'Buraydah', timezoneMode: 'auto' };
assert(resolveTimezone(buraydahSettings, dec8).offset === 3 && resolveTimezone(buraydahSettings, dec8).isDst === false, 'Buraydah Dec 8 is UTC+3 without DST');
assert(resolveTimezone(buraydahSettings, jul1).offset === 3 && resolveTimezone(buraydahSettings, jul1).isDst === false, 'Buraydah Jul 1 is UTC+3 without DST');

// London EU DST (Dec 8 = UTC+0, Jul 1 = UTC+1)
const londonSettings = { locationMode: 'preset', selectedCityId: 'london', cityName: 'London', timezoneMode: 'auto' };
assert(resolveTimezone(londonSettings, dec8).offset === 0, 'London Dec 8 resolves to UTC+0');
assert(resolveTimezone(londonSettings, jul1).offset === 1, 'London Jul 1 resolves to UTC+1');

// Legacy saved settings migration (stored timezone: 3 without timezoneMode/dstRule)
const legacyMitGhamr = { selectedCityId: 'mit_ghamr', cityName: 'Mit Ghamr', timezone: 3 };
assert(resolveTimezone(legacyMitGhamr, dec8).offset === 2, 'Legacy Mit Ghamr settings auto-resolve to UTC+2 in Winter');

// Manual mode overrides
assert(resolveTimezone({ ...mitGhamrSettings, timezoneMode: 'manual', manualTimezone: 3 }, dec8).offset === 3, 'Manual override forces UTC+3 in Winter');
assert(resolveTimezone({ ...mitGhamrSettings, timezoneMode: 'manual', manualTimezone: 2 }, jul1).offset === 2, 'Manual override forces UTC+2 in Summer');

// GPS Auto mode in Mit Ghamr coordinates
const gpsMitGhamr = { locationMode: 'gps', latitude: 30.7192, longitude: 31.2589, timezoneMode: 'auto', dstRule: 'none' };
assert(resolveTimezone(gpsMitGhamr, dec8).offset === 2, 'GPS at Mit Ghamr Dec 8 resolves to UTC+2');
assert(resolveTimezone(gpsMitGhamr, jul1).offset === 3, 'GPS at Mit Ghamr Jul 1 resolves to UTC+3');

// formatUtcOffset check
assert(formatUtcOffset(2) === 'UTC+2' && formatUtcOffset(0) === 'UTC+0' && formatUtcOffset(-5) === 'UTC-5', 'formatUtcOffset formats offsets cleanly');

// 10. Expanded City Presets & US DST Validation
console.log('\nTest 10: Expanded City Presets & US DST Validation');
assert(CITIES.length === 48, `Expected 48 cities, got ${CITIES.length}`);

const cityIds = new Set(CITIES.map(c => c.id));
assert(cityIds.size === CITIES.length, 'All city IDs are unique');

const validDstRules = ['none', 'egypt', 'eu', 'us'];
let allCitiesValid = true;
for (const city of CITIES) {
  const metaValid =
    typeof city.lat === 'number' && !isNaN(city.lat) && city.lat >= -90 && city.lat <= 90 &&
    typeof city.lon === 'number' && !isNaN(city.lon) && city.lon >= -180 && city.lon <= 180 &&
    typeof city.timezone === 'number' && !isNaN(city.timezone) &&
    Boolean(METHODS[city.method]) &&
    Boolean(ASR_RULES[city.asrRule]) &&
    validDstRules.includes(city.dstRule);

  const tzResolved = resolveTimezone({ locationMode: 'preset', selectedCityId: city.id, cityName: city.name, timezoneMode: 'auto' }, dec8);
  const cityEngine = new PrayerEngine({ method: city.method, asrRule: city.asrRule });
  const sched = cityEngine.calculate(dec8, city.lat, city.lon, tzResolved.offset);
  const schedValid = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].every(k =>
    sched[k] && typeof sched[k].hours === 'number' && !isNaN(sched[k].hours) &&
    typeof sched[k].minutes === 'number' && !isNaN(sched[k].minutes) &&
    typeof sched[k].timestamp === 'number' && !isNaN(sched[k].timestamp)
  );

  if (!metaValid || !schedValid) {
    allCitiesValid = false;
    console.error(`  [ERROR] Invalid city configuration or calculation: ${city.id}`);
  }
}
assert(allCitiesValid, 'All 48 city presets have valid metadata and calculate valid prayer times on Dec 8, 2026');

// US DST 2026 boundaries (2nd Sunday of March = Mar 8, 1st Sunday of November = Nov 1)
assert(isDstActive('us', new Date(2026, 2, 7)) === false, 'US Mar 7, 2026 is Standard Time (DST inactive)');
assert(isDstActive('us', new Date(2026, 2, 8)) === true, 'US Mar 8, 2026 is Daylight Time (DST active)');
assert(isDstActive('us', new Date(2026, 9, 31)) === true, 'US Oct 31, 2026 is Daylight Time (DST active)');
assert(isDstActive('us', new Date(2026, 10, 1)) === false, 'US Nov 1, 2026 is Standard Time (DST inactive)');

const nySettings = { locationMode: 'preset', selectedCityId: 'new_york', cityName: 'New York', timezoneMode: 'auto' };
assert(resolveTimezone(nySettings, dec8).offset === -5, 'New York Dec 8 resolves to UTC-5');
assert(resolveTimezone(nySettings, jul1).offset === -4, 'New York Jul 1 resolves to UTC-4');

console.log(`\n=== RESULTS: ${passedTests} / ${totalTests} TESTS PASSED ===`);
if (passedTests === totalTests) {
  console.log('ALL VERIFICATIONS SUCCESSFUL!\n');
} else {
  process.exit(1);
}
