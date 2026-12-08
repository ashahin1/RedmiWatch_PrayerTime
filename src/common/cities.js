/**
 * Built-in City Presets for Offline Fallback
 */

export const CITIES = [
  // Saudi Arabia
  {
    id: 'riyadh',
    name: 'Riyadh',
    nameAr: 'الرياض',
    country: 'Saudi Arabia',
    lat: 24.7136,
    lon: 46.6753,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'makkah',
    name: 'Makkah',
    nameAr: 'مكة المكرمة',
    country: 'Saudi Arabia',
    lat: 21.4225,
    lon: 39.8262,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'madinah',
    name: 'Madinah',
    nameAr: 'المدينة المنورة',
    country: 'Saudi Arabia',
    lat: 24.5247,
    lon: 39.5692,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'jeddah',
    name: 'Jeddah',
    nameAr: 'جدة',
    country: 'Saudi Arabia',
    lat: 21.4858,
    lon: 39.1925,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'dammam',
    name: 'Dammam',
    nameAr: 'الدمام',
    country: 'Saudi Arabia',
    lat: 26.4207,
    lon: 50.0888,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'buraydah',
    name: 'Buraydah',
    nameAr: 'بريدة',
    country: 'Saudi Arabia',
    lat: 26.3260,
    lon: 43.9750,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },

  // Egypt
  {
    id: 'cairo',
    name: 'Cairo',
    nameAr: 'القاهرة',
    country: 'Egypt',
    lat: 30.0444,
    lon: 31.2357,
    timezone: 2,
    dstRule: 'egypt',
    method: 'Egypt',
    asrRule: 'Standard'
  },
  {
    id: 'alexandria',
    name: 'Alexandria',
    nameAr: 'الإسكندرية',
    country: 'Egypt',
    lat: 31.2001,
    lon: 29.9187,
    timezone: 2,
    dstRule: 'egypt',
    method: 'Egypt',
    asrRule: 'Standard'
  },
  {
    id: 'mansoura',
    name: 'Mansoura',
    nameAr: 'المنصورة',
    country: 'Egypt',
    lat: 31.0409,
    lon: 31.3785,
    timezone: 2,
    dstRule: 'egypt',
    method: 'Egypt',
    asrRule: 'Standard'
  },
  {
    id: 'mit_ghamr',
    name: 'Mit Ghamr',
    nameAr: 'ميت غمر',
    country: 'Egypt',
    lat: 30.7192,
    lon: 31.2589,
    timezone: 2,
    dstRule: 'egypt',
    method: 'Egypt',
    asrRule: 'Standard'
  },

  // Levant & Iraq
  {
    id: 'jerusalem',
    name: 'Jerusalem (Al-Quds)',
    nameAr: 'القدس',
    country: 'Palestine',
    lat: 31.7767,
    lon: 35.2345,
    timezone: 2,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'amman',
    name: 'Amman',
    nameAr: 'عمان',
    country: 'Jordan',
    lat: 31.9454,
    lon: 35.9284,
    timezone: 3,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'damascus',
    name: 'Damascus',
    nameAr: 'دمشق',
    country: 'Syria',
    lat: 33.5138,
    lon: 36.2765,
    timezone: 3,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'beirut',
    name: 'Beirut',
    nameAr: 'بيروت',
    country: 'Lebanon',
    lat: 33.8938,
    lon: 35.5018,
    timezone: 2,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'baghdad',
    name: 'Baghdad',
    nameAr: 'بغداد',
    country: 'Iraq',
    lat: 33.3152,
    lon: 44.3661,
    timezone: 3,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },

  // Gulf States & Yemen
  {
    id: 'dubai',
    name: 'Dubai',
    nameAr: 'دبي',
    country: 'UAE',
    lat: 25.2048,
    lon: 55.2708,
    timezone: 4,
    dstRule: 'none',
    method: 'Dubai',
    asrRule: 'Standard'
  },
  {
    id: 'abu_dhabi',
    name: 'Abu Dhabi',
    nameAr: 'أبوظبي',
    country: 'UAE',
    lat: 24.4539,
    lon: 54.3773,
    timezone: 4,
    dstRule: 'none',
    method: 'Dubai',
    asrRule: 'Standard'
  },
  {
    id: 'kuwait',
    name: 'Kuwait City',
    nameAr: 'الكويت',
    country: 'Kuwait',
    lat: 29.3759,
    lon: 47.9774,
    timezone: 3,
    dstRule: 'none',
    method: 'Kuwait',
    asrRule: 'Standard'
  },
  {
    id: 'doha',
    name: 'Doha',
    nameAr: 'الدوحة',
    country: 'Qatar',
    lat: 25.2854,
    lon: 51.5310,
    timezone: 3,
    dstRule: 'none',
    method: 'Qatar',
    asrRule: 'Standard'
  },
  {
    id: 'manama',
    name: 'Manama',
    nameAr: 'المنامة',
    country: 'Bahrain',
    lat: 26.2285,
    lon: 50.5860,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'muscat',
    name: 'Muscat',
    nameAr: 'مسقط',
    country: 'Oman',
    lat: 23.5880,
    lon: 58.3829,
    timezone: 4,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },
  {
    id: 'sanaa',
    name: 'Sana\'a',
    nameAr: 'صنعاء',
    country: 'Yemen',
    lat: 15.3694,
    lon: 44.1910,
    timezone: 3,
    dstRule: 'none',
    method: 'UmmAlQura',
    asrRule: 'Standard'
  },

  // North Africa
  {
    id: 'tunis',
    name: 'Tunis',
    nameAr: 'تونس',
    country: 'Tunisia',
    lat: 36.8065,
    lon: 10.1815,
    timezone: 1,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'algiers',
    name: 'Algiers',
    nameAr: 'الجزائر',
    country: 'Algeria',
    lat: 36.7538,
    lon: 3.0588,
    timezone: 1,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'casablanca',
    name: 'Casablanca',
    nameAr: 'الدار البيضاء',
    country: 'Morocco',
    lat: 33.5731,
    lon: -7.5898,
    timezone: 1,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'fez',
    name: 'Fez',
    nameAr: 'فاس',
    country: 'Morocco',
    lat: 34.0181,
    lon: -5.0078,
    timezone: 1,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'tripoli',
    name: 'Tripoli',
    nameAr: 'طرابلس',
    country: 'Libya',
    lat: 32.8872,
    lon: 13.1913,
    timezone: 2,
    dstRule: 'none',
    method: 'Egypt',
    asrRule: 'Standard'
  },
  {
    id: 'khartoum',
    name: 'Khartoum',
    nameAr: 'الخرطوم',
    country: 'Sudan',
    lat: 15.5007,
    lon: 32.5599,
    timezone: 2,
    dstRule: 'none',
    method: 'Egypt',
    asrRule: 'Standard'
  },

  // Turkey, Central Asia & Iran
  {
    id: 'istanbul',
    name: 'Istanbul',
    nameAr: 'إسطنبول',
    country: 'Turkey',
    lat: 41.0082,
    lon: 28.9784,
    timezone: 3,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'ankara',
    name: 'Ankara',
    nameAr: 'أنقرة',
    country: 'Turkey',
    lat: 39.9334,
    lon: 32.8597,
    timezone: 3,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    nameAr: 'سمرقند',
    country: 'Uzbekistan',
    lat: 39.6542,
    lon: 66.9597,
    timezone: 5,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Hanafi'
  },
  {
    id: 'tehran',
    name: 'Tehran',
    nameAr: 'طهران',
    country: 'Iran',
    lat: 35.6892,
    lon: 51.3890,
    timezone: 3.5,
    dstRule: 'none',
    method: 'Tehran',
    asrRule: 'Standard'
  },

  // South & Southeast Asia
  {
    id: 'karachi',
    name: 'Karachi',
    nameAr: 'كراتشي',
    country: 'Pakistan',
    lat: 24.8607,
    lon: 67.0011,
    timezone: 5,
    dstRule: 'none',
    method: 'Karachi',
    asrRule: 'Hanafi'
  },
  {
    id: 'lahore',
    name: 'Lahore',
    nameAr: 'لاهور',
    country: 'Pakistan',
    lat: 31.5204,
    lon: 74.3587,
    timezone: 5,
    dstRule: 'none',
    method: 'Karachi',
    asrRule: 'Hanafi'
  },
  {
    id: 'islamabad',
    name: 'Islamabad',
    nameAr: 'إسلام آباد',
    country: 'Pakistan',
    lat: 33.6844,
    lon: 73.0479,
    timezone: 5,
    dstRule: 'none',
    method: 'Karachi',
    asrRule: 'Hanafi'
  },
  {
    id: 'dhaka',
    name: 'Dhaka',
    nameAr: 'دكا',
    country: 'Bangladesh',
    lat: 23.8103,
    lon: 90.4125,
    timezone: 6,
    dstRule: 'none',
    method: 'Karachi',
    asrRule: 'Hanafi'
  },
  {
    id: 'new_delhi',
    name: 'New Delhi',
    nameAr: 'نيودلهي',
    country: 'India',
    lat: 28.6139,
    lon: 77.2090,
    timezone: 5.5,
    dstRule: 'none',
    method: 'Karachi',
    asrRule: 'Hanafi'
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    nameAr: 'جاكرتا',
    country: 'Indonesia',
    lat: -6.2088,
    lon: 106.8456,
    timezone: 7,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'kuala_lumpur',
    name: 'Kuala Lumpur',
    nameAr: 'كوالالمبور',
    country: 'Malaysia',
    lat: 3.1390,
    lon: 101.6869,
    timezone: 8,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    nameAr: 'سنغافورة',
    country: 'Singapore',
    lat: 1.3521,
    lon: 103.8198,
    timezone: 8,
    dstRule: 'none',
    method: 'MWL',
    asrRule: 'Standard'
  },

  // Europe & North America
  {
    id: 'cordoba',
    name: 'Cordoba',
    nameAr: 'قرطبة',
    country: 'Spain',
    lat: 37.8882,
    lon: -4.7794,
    timezone: 1,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'sarajevo',
    name: 'Sarajevo',
    nameAr: 'سراييفو',
    country: 'Bosnia & Herzegovina',
    lat: 43.8563,
    lon: 18.4131,
    timezone: 1,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Hanafi'
  },
  {
    id: 'london',
    name: 'London',
    nameAr: 'لندن',
    country: 'United Kingdom',
    lat: 51.5074,
    lon: -0.1278,
    timezone: 0,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'paris',
    name: 'Paris',
    nameAr: 'باريس',
    country: 'France',
    lat: 48.8566,
    lon: 2.3522,
    timezone: 1,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'berlin',
    name: 'Berlin',
    nameAr: 'برلين',
    country: 'Germany',
    lat: 52.5200,
    lon: 13.4050,
    timezone: 1,
    dstRule: 'eu',
    method: 'MWL',
    asrRule: 'Standard'
  },
  {
    id: 'new_york',
    name: 'New York',
    nameAr: 'نيويورك',
    country: 'USA',
    lat: 40.7128,
    lon: -74.0060,
    timezone: -5,
    dstRule: 'us',
    method: 'ISNA',
    asrRule: 'Standard'
  },
  {
    id: 'chicago',
    name: 'Chicago',
    nameAr: 'شيكاغو',
    country: 'USA',
    lat: 41.8781,
    lon: -87.6298,
    timezone: -6,
    dstRule: 'us',
    method: 'ISNA',
    asrRule: 'Standard'
  },
  {
    id: 'toronto',
    name: 'Toronto',
    nameAr: 'تورونتو',
    country: 'Canada',
    lat: 43.6532,
    lon: -79.3832,
    timezone: -5,
    dstRule: 'us',
    method: 'ISNA',
    asrRule: 'Standard'
  }
];

export const DEFAULT_CITY = CITIES[0]; // Riyadh
