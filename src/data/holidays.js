// Holiday Matching Engine, Multi-Calendar Date Calculator & Customization Catalogs

export const COUNTRIES = [
  { code: 'US', name: 'United States', flag: '🇺🇸', suggestedHeritage: ['north_american'] },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', suggestedHeritage: ['north_american'] },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', suggestedHeritage: ['european'] },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', suggestedHeritage: ['latin_hispanic'] },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', suggestedHeritage: ['latin_hispanic'] },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', suggestedHeritage: ['latin_hispanic'] },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', suggestedHeritage: ['european', 'latin_hispanic'] },
  { code: 'FR', name: 'France', flag: '🇫🇷', suggestedHeritage: ['european'] },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', suggestedHeritage: ['european'] },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', suggestedHeritage: ['european'] },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', suggestedHeritage: ['arab_mena'] },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', suggestedHeritage: ['arab_mena'] },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', suggestedHeritage: ['arab_mena'] },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', suggestedHeritage: ['arab_mena', 'african_diaspora'] },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', suggestedHeritage: ['arab_mena', 'european'] },
  { code: 'IR', name: 'Iran', flag: '🇮🇷', suggestedHeritage: ['persian'] },
  { code: 'IL', name: 'Israel', flag: '🇮🇱', suggestedHeritage: ['jewish_cultural'] },
  { code: 'IN', name: 'India', flag: '🇮🇳', suggestedHeritage: ['south_asian'] },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', suggestedHeritage: ['south_asian'] },
  { code: 'CN', name: 'China', flag: '🇨🇳', suggestedHeritage: ['east_asian'] },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', suggestedHeritage: ['east_asian'] },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', suggestedHeritage: ['east_asian'] },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', suggestedHeritage: ['southeast_asian', 'east_asian'] },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', suggestedHeritage: ['southeast_asian'] },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', suggestedHeritage: ['southeast_asian'] },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', suggestedHeritage: ['african_diaspora'] },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', suggestedHeritage: ['african_diaspora'] },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', suggestedHeritage: ['north_american', 'european'] },
  { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', suggestedHeritage: ['european'] },
  { code: 'GLOBAL', name: 'Global / Other', flag: '🌍', suggestedHeritage: [] }
];

export const HERITAGES = [
  { id: 'north_american', label: 'North American', icon: '🍁' },
  { id: 'latin_hispanic', label: 'Latin American & Hispanic', icon: '🌺' },
  { id: 'european', label: 'European', icon: '🏰' },
  { id: 'arab_mena', label: 'Middle Eastern & Arab', icon: '🌙' },
  { id: 'persian', label: 'Persian & Central Asian', icon: '🌷' },
  { id: 'south_asian', label: 'South Asian / Desi', icon: '🪷' },
  { id: 'east_asian', label: 'East Asian', icon: '🏮' },
  { id: 'southeast_asian', label: 'Southeast Asian', icon: '🌴' },
  { id: 'african_diaspora', label: 'African & Afro-Diaspora', icon: '🌍' },
  { id: 'jewish_cultural', label: 'Jewish Cultural Heritage', icon: '✡️' }
];

export const TRADITIONS = [
  { id: 'secular', label: 'Secular / Universal', icon: '✨', desc: 'Civic, seasonal & personal milestones' },
  { id: 'christian', label: 'Christian', icon: '🎄', desc: 'Christmas, Easter, Epiphany & St. Nicholas' },
  { id: 'muslim', label: 'Muslim / Islamic', icon: '🕌', desc: 'Ramadan, Eid al-Fitr & Eid al-Adha' },
  { id: 'jewish', label: 'Jewish', icon: '🕎', desc: 'Hanukkah, Purim & Rosh Hashanah' },
  { id: 'hindu', label: 'Hindu', icon: '🪔', desc: 'Diwali, Holi & Raksha Bandhan' },
  { id: 'buddhist', label: 'Buddhist', icon: '🪷', desc: 'Vesak & Lunar celebrations' },
  { id: 'sikh', label: 'Sikh', icon: '🌾', desc: 'Vaisakhi & festival of lights' },
  { id: 'solstice', label: 'Solstice & Earth-Based', icon: '❄️', desc: 'Winter Yule & seasonal equinoxes' }
];

export const RELATIONSHIP_STATUSES = [
  { id: 'single', label: 'Single', icon: '🌟' },
  { id: 'partnered', label: 'In a Relationship', icon: '💕' },
  { id: 'engaged', label: 'Engaged', icon: '💍' },
  { id: 'married', label: 'Married', icon: '🥂' }
];

export const LIFE_ROLES = [
  { id: 'celebrate_mom', label: "Celebrate Mother's Day", icon: '💐' },
  { id: 'celebrate_dad', label: "Celebrate Father's Day", icon: '👔' },
  { id: 'siblings', label: 'Celebrate with Siblings', icon: '🫶' },
  { id: 'spooky_fan', label: 'Love Halloween & Spooky Season', icon: '🎃' },
  { id: 'graduating', label: 'Graduating / Student Milestone', icon: '🎓', dateField: 'graduationDate', dateLabel: 'Graduation Date' },
  { id: 'new_home', label: 'Moving / New Home Housewarming', icon: '🏡', dateField: 'housewarmingDate', dateLabel: 'Housewarming Date' },
  { id: 'expecting_baby', label: 'Baby Shower / New Parent', icon: '🍼', dateField: 'babyDate', dateLabel: 'Shower or Due Date' },
  { id: 'pet_parent', label: 'Pet Parent (Pet Birthday / Gotcha Day)', icon: '🐾', dateField: 'petDate', dateLabel: 'Pet Celebration Date' }
];

export const CENTERPIECE_STYLES = [
  { id: 'classic', label: 'Classic Heritage', primary: '#2d8a56', accent: '#f7c948', glow: '#ffe082' },
  { id: 'royal_gold', label: 'Royal Gold & Velvet', primary: '#8c2d4b', accent: '#ffd43b', glow: '#fff3bf' },
  { id: 'frost_crystal', label: 'Crystal Frost', primary: '#3b82f6', accent: '#e0f2fe', glow: '#7dd3fc' },
  { id: 'cozy_pastel', label: 'Cozy Rose & Cream', primary: '#e879a0', accent: '#fde68a', glow: '#fbcfe8' },
  { id: 'midnight_neon', label: 'Midnight Aurora', primary: '#6d28d9', accent: '#2dd4bf', glow: '#5eead4' }
];

export const BACKDROPS = [
  { id: 'starlit', label: 'Starlit Midnight', top: '#090d1e', bottom: '#1b2448', floor: '#141a33' },
  { id: 'hearth', label: 'Cozy Warm Hearth', top: '#231115', bottom: '#4a211d', floor: '#2e1513' },
  { id: 'courtyard', label: 'Golden Palace Courtyard', top: '#131836', bottom: '#31264f', floor: '#231c38' },
  { id: 'snowy', label: 'Frosted Alpine Night', top: '#0d1f33', bottom: '#1f4260', floor: '#dbeafe' },
  { id: 'garden', label: 'Enchanted Twilight Garden', top: '#0e2224', bottom: '#1d433e', floor: '#142f2c' },
  { id: 'festival', label: 'Velvet Ruby Lounge', top: '#290c1e', bottom: '#541633', floor: '#330f22' }
];

export const LIGHT_PALETTES = [
  { id: 'warm_gold', label: 'Warm Candlelight', colors: ['#ffe066', '#ffd43b', '#ffa94d', '#fff3bf'] },
  { id: 'festive_multi', label: 'Festive Rainbow', colors: ['#ff6b6b', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8'] },
  { id: 'emerald_ruby', label: 'Emerald & Ruby', colors: ['#40c057', '#ff6b6b', '#ffd43b', '#69db7c'] },
  { id: 'sapphire_silver', label: 'Sapphire & Silver', colors: ['#74c0fc', '#e7f5ff', '#339af0', '#a5d8ff'] },
  { id: 'rose_pearl', label: 'Rose & Pearl', colors: ['#faa2c1', '#fff0f6', '#f783ac', '#ffe8cc'] },
  { id: 'saffron_magenta', label: 'Saffron & Marigold', colors: ['#ff922b', '#ffd43b', '#f06595', '#ffa94d'] }
];

export const TOPPERS = [
  { id: 'star', label: 'Radiant Star', icon: '⭐' },
  { id: 'crescent', label: 'Golden Crescent', icon: '🌙' },
  { id: 'crown', label: 'Royal Crown', icon: '👑' },
  { id: 'heart', label: 'Glowing Heart', icon: '💖' },
  { id: 'flame', label: 'Sacred Flame', icon: '🕯️' },
  { id: 'lotus', label: 'Blooming Lotus', icon: '🪷' },
  { id: 'sparkler', label: 'Midnight Sparkler', icon: '✨' },
  { id: 'bow', label: 'Velvet Ribbon', icon: '🎀' }
];

export const WEATHERS = [
  { id: 'sparkles', label: 'Golden Starlight', icon: '✨' },
  { id: 'snow', label: 'Gentle Snowfall', icon: '❄️' },
  { id: 'lanterns', label: 'Floating Sky Embers', icon: '🏮' },
  { id: 'petals', label: 'Blossom Petals', icon: '🌸' },
  { id: 'confetti', label: 'Celebration Confetti', icon: '🎊' },
  { id: 'hearts', label: 'Floating Hearts', icon: '💕' }
];

export const GIFT_WRAPPERS = [
  { id: 'crimson_velvet', label: 'Crimson Velvet Box', boxColor: '#e03131', lidColor: '#ff6b6b', shape: 'box', icon: '🎁' },
  { id: 'emerald_pine', label: 'Emerald Satin Parcel', boxColor: '#2b8a3e', lidColor: '#40c057', shape: 'box', icon: '🎄' },
  { id: 'royal_sapphire', label: 'Sapphire Silver Box', boxColor: '#1971c2', lidColor: '#4dabf7', shape: 'box', icon: '💎' },
  { id: 'hongbao_envelope', label: 'Lucky Red & Gold Silk Envelope', boxColor: '#c92a2a', lidColor: '#ffd43b', shape: 'envelope', icon: '🧧' },
  { id: 'eidiya_chest', label: 'Ornate Brass & Jewel Chest', boxColor: '#b45309', lidColor: '#fbbf24', shape: 'chest', icon: '🌙' },
  { id: 'diwali_mithai', label: 'Saffron & Magenta Festive Box', boxColor: '#c2255c', lidColor: '#ff922b', shape: 'chest', icon: '🪔' },
  { id: 'pastel_cakebox', label: 'Sprinkle Party Parcel', boxColor: '#f06595', lidColor: '#fcc2d7', shape: 'box', icon: '🎂' },
  { id: 'lavender_dream', label: 'Amethyst Crystal Box', boxColor: '#6741d9', lidColor: '#9775fa', shape: 'box', icon: '🔮' },
  { id: 'spooky_parcel', label: 'Midnight Pumpkin Parcel', boxColor: '#d9480f', lidColor: '#2b193d', shape: 'chest', icon: '🎃' },
  { id: 'kraft_botanical', label: 'Cozy Kraft & Twine', boxColor: '#a47148', lidColor: '#bc8a5f', shape: 'box', icon: '🌿' }
];

export const RIBBON_COLORS = [
  { id: 'gold', label: 'Champagne Gold', hex: '#ffd43b' },
  { id: 'ivory', label: 'Silk Ivory', hex: '#fff9db' },
  { id: 'rose', label: 'Rose Pink', hex: '#ff85a1' },
  { id: 'silver', label: 'Frost Silver', hex: '#dee2e6' },
  { id: 'mint', label: 'Mint Emerald', hex: '#63e6be' },
  { id: 'crimson', label: 'Berry Ribbon', hex: '#ff4d6d' },
  { id: 'sky', label: 'Celestial Blue', hex: '#74c0fc' },
  { id: 'violet', label: 'Royal Violet', hex: '#b197fc' }
];

export const GIFT_CHARMS = [
  '🌟', '💌', '🕯️', '🧸', '🍫', '🌹', '🌙', '🪔', '🧧', '🎈', '🥂', '🍪', '💎', '🦋', '🎵', '🕊️'
];

export const MUSIC_MELODIES = [
  { id: 'celestial_chime', label: 'Celestial Music Box' },
  { id: 'festive_bells', label: 'Cozy Winter Sleigh Bells' },
  { id: 'lantern_oud', label: 'Starlit Courtyard Harp' },
  { id: 'birthday_spark', label: 'Celebration Fanfare' },
  { id: 'sweet_waltz', label: 'Rose Petal Waltz' }
];

// Date calculation utilities
function makeLocalMidnight(year, month1, day) {
  return new Date(year, month1 - 1, day, 0, 0, 0, 0);
}

function nthWeekdayOfMonth(year, month1, weekday0Sun, n) {
  if (n > 0) {
    const first = new Date(year, month1 - 1, 1);
    const offset = (weekday0Sun - first.getDay() + 7) % 7;
    return makeLocalMidnight(year, month1, 1 + offset + (n - 1) * 7);
  }
  // Last weekday of month when n === -1
  const last = new Date(year, month1, 0);
  const offset = (last.getDay() - weekday0Sun + 7) % 7;
  return makeLocalMidnight(year, month1, last.getDate() - offset);
}

function computeEasterSunday(year) {
  // Anonymous Gregorian Computus algorithm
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
  return makeLocalMidnight(year, month, day);
}

function addDays(date, days) {
  const d = new Date(date.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

// Lookup tables for lunar / Hijri / Hebrew / Hindu holidays across 2026-2031
const TABLE_DATES = {
  ramadan_welcome: {
    2026: [2, 18], 2027: [2, 8], 2028: [1, 28], 2029: [1, 16], 2030: [1, 5], 2031: [12, 26]
  },
  eid_al_fitr: {
    2026: [3, 20], 2027: [3, 10], 2028: [2, 27], 2029: [2, 15], 2030: [2, 4], 2031: [1, 25]
  },
  eid_al_adha: {
    2026: [5, 27], 2027: [5, 17], 2028: [5, 5], 2029: [4, 24], 2030: [4, 14], 2031: [4, 3]
  },
  hanukkah: {
    2026: [12, 5], 2027: [12, 25], 2028: [12, 13], 2029: [12, 2], 2030: [12, 21], 2031: [12, 10]
  },
  purim: {
    2026: [3, 3], 2027: [3, 23], 2028: [3, 12], 2029: [3, 1], 2030: [3, 19], 2031: [3, 9]
  },
  rosh_hashanah: {
    2026: [9, 12], 2027: [10, 2], 2028: [9, 21], 2029: [9, 10], 2030: [9, 28], 2031: [9, 18]
  },
  diwali: {
    2026: [11, 8], 2027: [10, 29], 2028: [10, 17], 2029: [11, 5], 2030: [10, 26], 2031: [11, 14]
  },
  holi: {
    2026: [3, 4], 2027: [3, 22], 2028: [3, 11], 2029: [2, 28], 2030: [3, 20], 2031: [3, 9]
  },
  raksha_bandhan: {
    2026: [8, 28], 2027: [8, 17], 2028: [8, 5], 2029: [8, 23], 2030: [8, 13], 2031: [8, 2]
  },
  lunar_new_year: {
    2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23]
  },
  mid_autumn: {
    2026: [9, 25], 2027: [9, 15], 2028: [10, 3], 2029: [9, 22], 2030: [9, 12], 2031: [10, 1]
  },
  vesak: {
    2026: [5, 31], 2027: [5, 20], 2028: [5, 9], 2029: [5, 27], 2030: [5, 17], 2031: [5, 6]
  }
};

function dateFromTable(key, year) {
  const entry = TABLE_DATES[key]?.[year] || TABLE_DATES[key]?.[2027] || [1, 1];
  return makeLocalMidnight(year, entry[0], entry[1]);
}

function parseMonthDayFromISO(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return null;
  const parts = isoStr.split('-').map(Number);
  if (parts.length < 3 || !parts[1] || !parts[2]) return null;
  return { year: parts[0], month: parts[1], day: parts[2] };
}

/**
 * Given a getYearDate(year) function and a reference `now`, returns the active occurrence
 * (if within a 5-day celebration unwrap window after midnight) OR the next upcoming occurrence.
 */
function resolveNextOrActiveDate(getYearDateFn, now = new Date(), activeGraceDays = 5) {
  const currentYear = now.getFullYear();
  const candidates = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2]
    .map((yr) => getYearDateFn(yr))
    .filter(Boolean)
    .sort((a, b) => a.getTime() - b.getTime());

  for (const d of candidates) {
    const windowEnd = new Date(d.getTime() + activeGraceDays * 86400000);
    if (now.getTime() < windowEnd.getTime()) {
      return d;
    }
  }
  return candidates[candidates.length - 1];
}

function resolveOneTimeOrAnnualDate(isoStr, now = new Date(), annual = true) {
  const parsed = parseMonthDayFromISO(isoStr);
  if (!parsed) return null;
  if (!annual && parsed.year >= now.getFullYear()) {
    const exact = makeLocalMidnight(parsed.year, parsed.month, parsed.day);
    if (now.getTime() < exact.getTime() + 7 * 86400000) return exact;
  }
  return resolveNextOrActiveDate((yr) => {
    const maxDay = new Date(yr, parsed.month, 0).getDate();
    return makeLocalMidnight(yr, parsed.month, Math.min(parsed.day, maxDay));
  }, now, 5);
}

// Complete World & Personal Holiday Definitions
export const HOLIDAY_CATALOG = [
  // --- PERSONAL MILESTONES ---
  {
    id: 'birthday',
    name: 'Your Birthday',
    icon: '🎂',
    category: 'Personal Milestone',
    centerpiece: 'cake',
    themeColor: '#ff6b8b',
    defaults: { style: 'cozy_pastel', backdrop: 'festival', lights: 'festive_multi', topper: 'sparkler', weather: 'confetti' },
    tagline: 'A multi-tier celebration cake surrounded by secret birthday wishes & wrapped surprises.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.birthDate, now, true),
    match: (profile) => {
      if (parseMonthDayFromISO(profile?.birthDate)) {
        const p = parseMonthDayFromISO(profile.birthDate);
        const monthName = new Date(2027, p.month - 1, p.day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return `🎂 Your Birthday (${monthName})`;
      }
      return null;
    }
  },
  {
    id: 'anniversary',
    name: 'Anniversary Gift Hub',
    icon: '💍',
    category: 'Personal Milestone',
    centerpiece: 'rose_arch',
    themeColor: '#f06595',
    defaults: { style: 'royal_gold', backdrop: 'festival', lights: 'rose_pearl', topper: 'heart', weather: 'hearts' },
    tagline: 'A blooming rose & love-lock arch for secret anniversary letters and keepsakes.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.anniversaryDate, now, true),
    match: (profile) => {
      const partnered = ['partnered', 'engaged', 'married'].includes(profile?.relationshipStatus);
      if (partnered && parseMonthDayFromISO(profile?.anniversaryDate)) {
        return profile?.partnerName ? `💍 Anniversary with ${profile.partnerName}` : '💍 Your Anniversary Date';
      }
      return null;
    }
  },
  {
    id: 'graduation',
    name: 'Graduation Gift Hub',
    icon: '🎓',
    category: 'Life Milestone',
    centerpiece: 'pedestal',
    themeColor: '#ffd43b',
    defaults: { style: 'royal_gold', backdrop: 'starlit', lights: 'warm_gold', topper: 'star', weather: 'confetti' },
    tagline: 'An illuminated laurel & cap pedestal where family and friends leave proud congratulatory gifts.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.graduationDate || `${now.getFullYear() + 1}-05-25`, now, false),
    match: (profile) => profile?.roles?.includes('graduating') ? '🎓 Graduation Milestone' : null
  },
  {
    id: 'housewarming',
    name: 'Housewarming Hearth Hub',
    icon: '🏡',
    category: 'Life Milestone',
    centerpiece: 'hearth_door',
    themeColor: '#ffa94d',
    defaults: { style: 'classic', backdrop: 'hearth', lights: 'warm_gold', topper: 'bow', weather: 'sparkles' },
    tagline: 'A warm glowing front hearth & wreath doorway welcoming blessings for your new home.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.housewarmingDate || `${now.getFullYear() + 1}-04-15`, now, false),
    match: (profile) => profile?.roles?.includes('new_home') ? '🏡 New Home Milestone' : null
  },
  {
    id: 'baby_shower',
    name: 'Baby Shower Wishing Tree',
    icon: '🍼',
    category: 'Life Milestone',
    centerpiece: 'cloud_tree',
    themeColor: '#74c0fc',
    defaults: { style: 'cozy_pastel', backdrop: 'starlit', lights: 'sapphire_silver', topper: 'star', weather: 'sparkles' },
    tagline: 'A dreamy starlight mobile & wishing cloud tree filled with notes and gifts for baby.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.babyDate || `${now.getFullYear() + 1}-06-10`, now, false),
    match: (profile) => profile?.roles?.includes('expecting_baby') ? '🍼 Baby Shower / New Parent' : null
  },
  {
    id: 'pet_day',
    name: 'Pet Birthday / Gotcha Day',
    icon: '🐾',
    category: 'Personal Milestone',
    centerpiece: 'cake',
    themeColor: '#63e6be',
    defaults: { style: 'cozy_pastel', backdrop: 'garden', lights: 'festive_multi', topper: 'heart', weather: 'confetti' },
    tagline: 'A playful treat tower & party stage celebrating your furry companion.',
    getDate: (profile, now) => resolveOneTimeOrAnnualDate(profile?.petDate || `${now.getFullYear() + 1}-08-26`, now, true),
    match: (profile) => profile?.roles?.includes('pet_parent')
      ? (profile?.petName ? `🐾 Pet Parent (${profile.petName})` : '🐾 Pet Parent')
      : null
  },

  // --- UNIVERSAL & CIVIC CELEBRATIONS ---
  {
    id: 'new_year',
    name: "New Year's Celebration",
    icon: '🥂',
    category: 'Global Holiday',
    centerpiece: 'fireworks_tower',
    themeColor: '#ffd43b',
    defaults: { style: 'midnight_neon', backdrop: 'starlit', lights: 'warm_gold', topper: 'sparkler', weather: 'confetti' },
    tagline: 'A glittering midnight clock spire where friends drop time-capsule wishes that unlock Jan 1 at 00:00.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 1, 1), now, 5),
    match: () => '🌍 Celebrated Worldwide'
  },
  {
    id: 'valentines',
    name: "Valentine's Day",
    icon: '💝',
    category: 'Love & Friendship',
    centerpiece: 'rose_arch',
    themeColor: '#ff4d6d',
    defaults: { style: 'cozy_pastel', backdrop: 'festival', lights: 'rose_pearl', topper: 'heart', weather: 'hearts' },
    tagline: 'A romantic rose archway for secret admirers, partners, and heartfelt love letters.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 2, 14), now, 3),
    match: (profile) => {
      if (['partnered', 'engaged', 'married'].includes(profile?.relationshipStatus)) {
        return '💕 Relationship Celebration';
      }
      if (profile?.traditions?.includes('secular') || profile?.traditions?.includes('christian')) {
        return '💌 Seasonal Love & Admirer Hub';
      }
      return null;
    }
  },
  {
    id: 'mothers_day',
    name: "Mother's Day",
    icon: '💐',
    category: 'Family Holiday',
    centerpiece: 'bouquet_arch',
    themeColor: '#f783ac',
    defaults: { style: 'cozy_pastel', backdrop: 'garden', lights: 'rose_pearl', topper: 'bow', weather: 'petals' },
    tagline: 'A blooming botanical conservatory filled with gratitude cards and floral gift boxes.',
    getDate: (profile, now) => resolveNextOrActiveDate((yr) => {
      const c = profile?.country || 'US';
      if (['EG', 'SA', 'AE', 'MA'].includes(c)) return makeLocalMidnight(yr, 3, 21);
      if (c === 'GB') return addDays(computeEasterSunday(yr), -21); // Mothering Sunday
      if (c === 'MX') return makeLocalMidnight(yr, 5, 10);
      if (c === 'ES') return nthWeekdayOfMonth(yr, 5, 0, 1);
      if (c === 'FR') return nthWeekdayOfMonth(yr, 5, 0, -1);
      return nthWeekdayOfMonth(yr, 5, 0, 2);
    }, now, 3),
    match: (profile) => profile?.roles?.includes('celebrate_mom') ? "💐 Celebrating Mother's Day" : null
  },
  {
    id: 'fathers_day',
    name: "Father's Day",
    icon: '👔',
    category: 'Family Holiday',
    centerpiece: 'pedestal',
    themeColor: '#4dabf7',
    defaults: { style: 'classic', backdrop: 'hearth', lights: 'sapphire_silver', topper: 'crown', weather: 'sparkles' },
    tagline: 'A warm oak & trophy display shelf where family leaves secret appreciation notes and gifts.',
    getDate: (profile, now) => resolveNextOrActiveDate((yr) => {
      const c = profile?.country || 'US';
      if (['ES', 'IT'].includes(c)) return makeLocalMidnight(yr, 3, 19);
      if (['AU', 'NZ'].includes(c)) return nthWeekdayOfMonth(yr, 9, 0, 1);
      return nthWeekdayOfMonth(yr, 6, 0, 3);
    }, now, 3),
    match: (profile) => profile?.roles?.includes('celebrate_dad') ? "👔 Celebrating Father's Day" : null
  },
  {
    id: 'friendship_day',
    name: 'International Friendship Day',
    icon: '🫶',
    category: 'Love & Friendship',
    centerpiece: 'bouquet_arch',
    themeColor: '#38d9a9',
    defaults: { style: 'midnight_neon', backdrop: 'garden', lights: 'festive_multi', topper: 'star', weather: 'sparkles' },
    tagline: 'A glowing friendship garden where your best friends drop inside-joke capsules and letters.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 7, 30), now, 3),
    match: () => '🫶 Universal Friendship Celebration'
  },
  {
    id: 'halloween',
    name: 'Halloween Trick-or-Treat Hub',
    icon: '🎃',
    category: 'Seasonal Holiday',
    centerpiece: 'pumpkin_oak',
    themeColor: '#ff922b',
    defaults: { style: 'midnight_neon', backdrop: 'starlit', lights: 'saffron_magenta', topper: 'flame', weather: 'lanterns' },
    tagline: 'An enchanted twisted oak & glowing jack-o’-lantern porch piled with mystery spooky parcels.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 10, 31), now, 3),
    match: (profile) => {
      if (profile?.roles?.includes('spooky_fan')) return '🎃 Halloween Fan';
      if (['US', 'CA', 'GB', 'MX', 'AU'].includes(profile?.country)) return `🎃 Popular in ${profile.country}`;
      return null;
    }
  },

  // --- CHRISTIAN & WESTERN TRADITIONS ---
  {
    id: 'christmas',
    name: 'Christmas Tree Hub',
    icon: '🎄',
    category: 'Christian & Cultural',
    centerpiece: 'fir_tree',
    themeColor: '#40c057',
    defaults: { style: 'classic', backdrop: 'snowy', lights: 'emerald_ruby', topper: 'star', weather: 'snow' },
    tagline: 'The classic Abeto-inspired evergreen fir tree where wrapped presents glow until Christmas midnight.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 12, 25), now, 6),
    match: (profile) => {
      if (profile?.traditions?.includes('christian')) return '🎄 Christian Tradition';
      if (['US', 'CA', 'GB', 'MX', 'BR', 'AR', 'ES', 'FR', 'DE', 'IT', 'PH', 'AU', 'NZ'].includes(profile?.country) && profile?.traditions?.includes('secular')) {
        return '🎄 Cultural Holiday in Your Region';
      }
      return null;
    }
  },
  {
    id: 'three_kings',
    name: 'Día de los Reyes (Three Kings)',
    icon: '👑',
    category: 'Christian & Hispanic',
    centerpiece: 'fir_tree',
    themeColor: '#ffd43b',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'warm_gold', topper: 'crown', weather: 'sparkles' },
    tagline: 'Follow the Star of Epiphany—friends place royal gift chests that unlock on January 6.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 1, 6), now, 4),
    match: (profile) => {
      if (profile?.heritages?.includes('latin_hispanic')) return '👑 Latin & Hispanic Heritage';
      if (['MX', 'ES', 'AR', 'PH'].includes(profile?.country)) return `👑 Celebrated in ${profile.country}`;
      return null;
    }
  },
  {
    id: 'easter',
    name: 'Easter Blossom & Egg Hub',
    icon: '🐣',
    category: 'Christian & Spring',
    centerpiece: 'blossom_egg',
    themeColor: '#a9e34b',
    defaults: { style: 'cozy_pastel', backdrop: 'garden', lights: 'festive_multi', topper: 'bow', weather: 'petals' },
    tagline: 'A pastel spring blossom meadow where friends hide painted gift eggs and sweet notes.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => computeEasterSunday(yr), now, 4),
    match: (profile) => profile?.traditions?.includes('christian') ? '🐣 Christian Tradition' : null
  },
  {
    id: 'st_nicholas',
    name: 'St. Nicholas Day',
    icon: '🥾',
    category: 'European & Christian',
    centerpiece: 'fir_tree',
    themeColor: '#fa5252',
    defaults: { style: 'classic', backdrop: 'hearth', lights: 'warm_gold', topper: 'star', weather: 'snow' },
    tagline: 'Cozy fireside winter spruce & festive boots for December 6 secret treats.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 12, 6), now, 3),
    match: (profile) => (profile?.traditions?.includes('christian') && profile?.heritages?.includes('european'))
      ? '🥾 European Christian Tradition'
      : null
  },

  // --- ISLAMIC / MUSLIM TRADITIONS ---
  {
    id: 'ramadan_welcome',
    name: 'Ramadan Fanous Courtyard',
    icon: '🏮',
    category: 'Islamic Tradition',
    centerpiece: 'fanous_courtyard',
    themeColor: '#fcc419',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'warm_gold', topper: 'crescent', weather: 'lanterns' },
    tagline: 'An illuminated brass Fanous lantern pavilion for Ramadan blessings, duas & thoughtful gifts.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('ramadan_welcome', yr), now, 5),
    match: (profile) => {
      if (profile?.traditions?.includes('muslim')) return '🏮 Islamic Tradition';
      if (['EG', 'SA', 'AE', 'MA', 'TR', 'PK', 'ID'].includes(profile?.country)) return `🏮 Celebrated in ${profile.country}`;
      return null;
    }
  },
  {
    id: 'eid_al_fitr',
    name: 'Eid al-Fitr Eidiya Hub',
    icon: '🌙',
    category: 'Islamic Tradition',
    centerpiece: 'fanous_courtyard',
    themeColor: '#38d9a9',
    defaults: { style: 'classic', backdrop: 'courtyard', lights: 'warm_gold', topper: 'crescent', weather: 'sparkles' },
    tagline: 'A starlit crescent & lantern arch where family and friends hang Eidiya envelopes & sweet chests.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('eid_al_fitr', yr), now, 5),
    match: (profile) => {
      if (profile?.traditions?.includes('muslim')) return '🌙 Muslim / Islamic Tradition';
      if (profile?.heritages?.includes('arab_mena')) return '🌙 Middle Eastern & Arab Heritage';
      return null;
    }
  },
  {
    id: 'eid_al_adha',
    name: 'Eid al-Adha Blessing Hub',
    icon: '🕌',
    category: 'Islamic Tradition',
    centerpiece: 'fanous_courtyard',
    themeColor: '#ffd43b',
    defaults: { style: 'royal_gold', backdrop: 'starlit', lights: 'warm_gold', topper: 'crescent', weather: 'sparkles' },
    tagline: 'Gather warm prayers, family Eidiya gifts, and festive greetings under a glowing golden dome.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('eid_al_adha', yr), now, 5),
    match: (profile) => profile?.traditions?.includes('muslim') ? '🕌 Muslim / Islamic Tradition' : null
  },

  // --- JEWISH TRADITIONS ---
  {
    id: 'hanukkah',
    name: 'Hanukkah Menorah Hub',
    icon: '🕎',
    category: 'Jewish Tradition',
    centerpiece: 'menorah_window',
    themeColor: '#4dabf7',
    defaults: { style: 'frost_crystal', backdrop: 'snowy', lights: 'sapphire_silver', topper: 'flame', weather: 'snow' },
    tagline: 'A glowing nine-branched Hanukkiah by a snowy window surrounded by blue-and-silver gifts.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('hanukkah', yr), now, 8),
    match: (profile) => (profile?.traditions?.includes('jewish') || profile?.heritages?.includes('jewish_cultural') || profile?.country === 'IL')
      ? '🕎 Jewish Tradition'
      : null
  },
  {
    id: 'purim',
    name: 'Purim Mishloach Manot Hub',
    icon: '🎭',
    category: 'Jewish Tradition',
    centerpiece: 'pedestal',
    themeColor: '#cc5de8',
    defaults: { style: 'royal_gold', backdrop: 'festival', lights: 'festive_multi', topper: 'crown', weather: 'confetti' },
    tagline: 'A joyful masquerade & treat basket table for exchanging Purim gifts and festive notes.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('purim', yr), now, 3),
    match: (profile) => (profile?.traditions?.includes('jewish') || profile?.heritages?.includes('jewish_cultural'))
      ? '🎭 Jewish Tradition'
      : null
  },
  {
    id: 'rosh_hashanah',
    name: 'Rosh Hashanah Sweet Year Hub',
    icon: '🍎',
    category: 'Jewish Tradition',
    centerpiece: 'gratitude_maple',
    themeColor: '#ffa94d',
    defaults: { style: 'royal_gold', backdrop: 'hearth', lights: 'warm_gold', topper: 'star', weather: 'sparkles' },
    tagline: 'A golden pomegranate & honey tree welcoming sweet wishes for the Jewish New Year.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('rosh_hashanah', yr), now, 4),
    match: (profile) => (profile?.traditions?.includes('jewish') || profile?.heritages?.includes('jewish_cultural'))
      ? '🍎 Jewish Tradition'
      : null
  },

  // --- HINDU, SIKH, BUDDHIST & SOUTH ASIAN ---
  {
    id: 'diwali',
    name: 'Diwali Diya & Rangoli Hub',
    icon: '🪔',
    category: 'Hindu, Sikh & Jain',
    centerpiece: 'diwali_mandala',
    themeColor: '#ff922b',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'saffron_magenta', topper: 'lotus', weather: 'lanterns' },
    tagline: 'A radiant marigold archway & glowing clay diya mandala surrounded by mithai & jewel gift chests.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('diwali', yr), now, 5),
    match: (profile) => {
      if (profile?.traditions?.includes('hindu') || profile?.traditions?.includes('sikh')) return '🪔 Festival of Lights Tradition';
      if (profile?.heritages?.includes('south_asian') || profile?.country === 'IN') return '🪔 South Asian Heritage';
      return null;
    }
  },
  {
    id: 'holi',
    name: 'Holi Festival of Colors Hub',
    icon: '🎨',
    category: 'Hindu & South Asian',
    centerpiece: 'diwali_mandala',
    themeColor: '#f06595',
    defaults: { style: 'cozy_pastel', backdrop: 'festival', lights: 'festive_multi', topper: 'lotus', weather: 'confetti' },
    tagline: 'A vibrant rainbow gulal courtyard bursting with colorful springtime gifts and joyful messages.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('holi', yr), now, 3),
    match: (profile) => (profile?.traditions?.includes('hindu') || profile?.heritages?.includes('south_asian'))
      ? '🎨 Hindu & South Asian Tradition'
      : null
  },
  {
    id: 'raksha_bandhan',
    name: 'Raksha Bandhan Sibling Hub',
    icon: '🧵',
    category: 'Hindu & Family',
    centerpiece: 'diwali_mandala',
    themeColor: '#fcc419',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'saffron_magenta', topper: 'bow', weather: 'sparkles' },
    tagline: 'Celebrate sibling bonds with virtual Rakhi threads, heartfelt promises & wrapped gifts.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('raksha_bandhan', yr), now, 3),
    match: (profile) => {
      const isDesi = profile?.traditions?.includes('hindu') || profile?.heritages?.includes('south_asian') || profile?.country === 'IN';
      if (isDesi && profile?.roles?.includes('siblings')) return '🧵 Sibling & South Asian Match';
      if (isDesi) return '🧵 South Asian Tradition';
      return null;
    }
  },
  {
    id: 'vaisakhi',
    name: 'Vaisakhi Harvest & New Year Hub',
    icon: '🌾',
    category: 'Sikh & Punjabi',
    centerpiece: 'diwali_mandala',
    themeColor: '#fab005',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'saffron_magenta', topper: 'flame', weather: 'lanterns' },
    tagline: 'A golden harvest pavilion adorned with marigold lights and celebratory gifts.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 4, 14), now, 3),
    match: (profile) => profile?.traditions?.includes('sikh') ? '🌾 Sikh Tradition' : null
  },
  {
    id: 'vesak',
    name: 'Vesak Lotus Lantern Hub',
    icon: '🪷',
    category: 'Buddhist Tradition',
    centerpiece: 'diwali_mandala',
    themeColor: '#faa2c1',
    defaults: { style: 'cozy_pastel', backdrop: 'garden', lights: 'rose_pearl', topper: 'lotus', weather: 'lanterns' },
    tagline: 'A serene illuminated lotus pond & lantern sanctuary for blessings of peace and kindness.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('vesak', yr), now, 3),
    match: (profile) => profile?.traditions?.includes('buddhist') ? '🪷 Buddhist Tradition' : null
  },

  // --- EAST & SOUTHEAST ASIAN TRADITIONS ---
  {
    id: 'lunar_new_year',
    name: 'Lunar New Year Hongbao Tree',
    icon: '🧧',
    category: 'East & SE Asian',
    centerpiece: 'lunar_blossom',
    themeColor: '#fa5252',
    defaults: { style: 'royal_gold', backdrop: 'festival', lights: 'warm_gold', topper: 'sparkler', weather: 'petals' },
    tagline: 'A blooming plum-blossom & red lantern tree where loved ones hang lucky red envelopes (Hongbao).',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('lunar_new_year', yr), now, 6),
    match: (profile) => {
      if (profile?.heritages?.includes('east_asian') || profile?.heritages?.includes('southeast_asian')) {
        return '🧧 East / Southeast Asian Heritage';
      }
      if (['CN', 'VN', 'KR', 'PH', 'ID'].includes(profile?.country)) return `🧧 Celebrated in ${profile.country}`;
      return null;
    }
  },
  {
    id: 'mid_autumn',
    name: 'Mid-Autumn Moon Festival Hub',
    icon: '🥮',
    category: 'East & SE Asian',
    centerpiece: 'lunar_blossom',
    themeColor: '#ffd43b',
    defaults: { style: 'royal_gold', backdrop: 'starlit', lights: 'warm_gold', topper: 'crescent', weather: 'lanterns' },
    tagline: 'Gather mooncake gift boxes and glowing paper lanterns beneath a full harvest moon.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => dateFromTable('mid_autumn', yr), now, 4),
    match: (profile) => (profile?.heritages?.includes('east_asian') || ['CN', 'VN', 'KR'].includes(profile?.country))
      ? '🥮 East Asian Heritage'
      : null
  },
  {
    id: 'white_day',
    name: 'White Day Gift Return Hub',
    icon: '🤍',
    category: 'East Asian',
    centerpiece: 'rose_arch',
    themeColor: '#e7f5ff',
    defaults: { style: 'frost_crystal', backdrop: 'starlit', lights: 'sapphire_silver', topper: 'heart', weather: 'hearts' },
    tagline: 'A porcelain-white & ribbon archway for sweet March 14 gift replies and confections.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 3, 14), now, 3),
    match: (profile) => (['JP', 'KR'].includes(profile?.country) || profile?.heritages?.includes('east_asian'))
      ? '🤍 East Asian March 14 Tradition'
      : null
  },

  // --- PERSIAN, AFRICAN DIASPORA, REGIONAL & SOLSTICE ---
  {
    id: 'kwanzaa',
    name: 'Kwanzaa Kinara & Zawadi Hub',
    icon: '🕯️',
    category: 'African Diaspora',
    centerpiece: 'menorah_window',
    themeColor: '#40c057',
    defaults: { style: 'classic', backdrop: 'hearth', lights: 'emerald_ruby', topper: 'flame', weather: 'sparkles' },
    tagline: 'A warm seven-candle Kinara table celebrating unity, heritage, and Zawadi gifts (Dec 26 – Jan 1).',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 12, 26), now, 7),
    match: (profile) => profile?.heritages?.includes('african_diaspora') ? '🕯️ African & Afro-Diaspora Heritage' : null
  },
  {
    id: 'boxing_day',
    name: 'Boxing Day Gift Exchange',
    icon: '🎁',
    category: 'Commonwealth Holiday',
    centerpiece: 'fir_tree',
    themeColor: '#ff6b6b',
    defaults: { style: 'royal_gold', backdrop: 'snowy', lights: 'warm_gold', topper: 'bow', weather: 'snow' },
    tagline: 'Keep the winter unwrapping alive with December 26 Boxing Day parcels and cozy notes.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 12, 26), now, 5),
    match: (profile) => ['GB', 'CA', 'AU', 'NZ', 'ZA', 'NG'].includes(profile?.country)
      ? `🎁 Celebrated in ${profile.country}`
      : null
  },
  {
    id: 'nowruz',
    name: 'Nowruz Haft-Seen Spring Hub',
    icon: '🌱',
    category: 'Persian & Central Asian',
    centerpiece: 'bouquet_arch',
    themeColor: '#51cf66',
    defaults: { style: 'classic', backdrop: 'garden', lights: 'emerald_ruby', topper: 'lotus', weather: 'petals' },
    tagline: 'A blossoming spring equinox garden & Haft-Seen display welcoming renewal and Eidi gifts.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 3, 20), now, 5),
    match: (profile) => (profile?.heritages?.includes('persian') || profile?.country === 'IR')
      ? '🌱 Persian & Nowruz Heritage'
      : null
  },
  {
    id: 'dia_de_muertos',
    name: 'Día de Muertos Marigold Tribute',
    icon: '🌼',
    category: 'Mexican & Latin Heritage',
    centerpiece: 'diwali_mandala',
    themeColor: '#ff922b',
    defaults: { style: 'royal_gold', backdrop: 'courtyard', lights: 'saffron_magenta', topper: 'flame', weather: 'petals' },
    tagline: 'A glowing cempasúchil marigold arch honoring cherished memories, stories, and family notes.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 11, 2), now, 3),
    match: (profile) => (profile?.country === 'MX' || profile?.heritages?.includes('latin_hispanic'))
      ? '🌼 Mexican & Latin Heritage'
      : null
  },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving Gratitude Tree',
    icon: '🍂',
    category: 'North American',
    centerpiece: 'gratitude_maple',
    themeColor: '#f76707',
    defaults: { style: 'classic', backdrop: 'hearth', lights: 'warm_gold', topper: 'bow', weather: 'lanterns' },
    tagline: 'An amber autumn maple tree where loved ones hang secret notes of thankfulness that unlock on Thanksgiving.',
    getDate: (profile, now) => resolveNextOrActiveDate((yr) => {
      if (profile?.country === 'CA') return nthWeekdayOfMonth(yr, 10, 1, 2); // 2nd Mon of Oct
      return nthWeekdayOfMonth(yr, 11, 4, 4); // 4th Thu of Nov
    }, now, 4),
    match: (profile) => (['US', 'CA'].includes(profile?.country) || profile?.heritages?.includes('north_american'))
      ? `🍂 Celebrated in ${profile?.country === 'CA' ? 'Canada' : 'North America'}`
      : null
  },
  {
    id: 'winter_solstice',
    name: 'Winter Solstice / Yule Tree',
    icon: '❄️',
    category: 'Solstice & Earth',
    centerpiece: 'fir_tree',
    themeColor: '#74c0fc',
    defaults: { style: 'frost_crystal', backdrop: 'snowy', lights: 'sapphire_silver', topper: 'star', weather: 'snow' },
    tagline: 'Celebrate the return of the sun on the longest night with evergreen boughs and solstice wishes.',
    getDate: (_p, now) => resolveNextOrActiveDate((yr) => makeLocalMidnight(yr, 12, 21), now, 4),
    match: (profile) => profile?.traditions?.includes('solstice') ? '❄️ Solstice & Earth Tradition' : null
  }
];

/**
 * Computes all holidays with resolved dates, unlock status, countdown info, and personalized match reasons.
 */
export function evaluateUserHolidays(profile, now = new Date()) {
  const customHolidays = (profile?.customHolidays || []).map((ch) => ({
    id: ch.id,
    name: ch.name,
    icon: ch.icon || '🎉',
    category: 'Custom Celebration',
    centerpiece: ch.centerpiece || 'cake',
    themeColor: ch.themeColor || '#ffd43b',
    defaults: {
      style: 'royal_gold',
      backdrop: 'starlit',
      lights: 'festive_multi',
      topper: 'star',
      weather: 'confetti'
    },
    tagline: ch.tagline || 'Your custom celebration Gift Hub where friends drop locked gifts for midnight.',
    getDate: (_p, refNow) => resolveOneTimeOrAnnualDate(ch.date, refNow, true),
    match: () => '✨ Custom Holiday You Added',
    isCustom: true
  }));

  const allDefs = [...HOLIDAY_CATALOG, ...customHolidays];
  const optedIn = new Set(profile?.extraHolidayIds || []);

  const evaluated = allDefs.map((def) => {
    const targetDate = def.getDate(profile, now);
    const autoReason = def.match(profile);
    const isOptedIn = optedIn.has(def.id);
    const matchReason = autoReason || (isOptedIn ? '➕ Added to Your Calendar' : null);

    let msUntil = targetDate ? targetDate.getTime() - now.getTime() : Infinity;
    const isUnlocked = targetDate ? now.getTime() >= targetDate.getTime() : false;
    const daysUntil = targetDate ? Math.ceil(msUntil / 86400000) : 999;

    return {
      ...def,
      targetDate,
      targetISO: targetDate ? formatLocalISO(targetDate) : null,
      formattedDate: targetDate
        ? targetDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
        : 'Set date in profile',
      shortDate: targetDate
        ? targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : 'Date needed',
      isMatched: Boolean(matchReason) && Boolean(targetDate),
      autoMatched: Boolean(autoReason),
      isOptedIn,
      matchReason,
      isUnlocked,
      msUntil,
      daysUntil
    };
  });

  // Sort: Unlocked active holidays first, then soonest upcoming
  evaluated.sort((a, b) => {
    if (a.isUnlocked && !b.isUnlocked) return -1;
    if (!a.isUnlocked && b.isUnlocked) return 1;
    const ta = a.targetDate ? a.targetDate.getTime() : Number.MAX_SAFE_INTEGER;
    const tb = b.targetDate ? b.targetDate.getTime() : Number.MAX_SAFE_INTEGER;
    return ta - tb;
  });

  return evaluated;
}

export function formatLocalISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatCountdownParts(targetISO, now = new Date()) {
  if (!targetISO) return { unlocked: false, days: 0, hours: 0, minutes: 0, seconds: 0, label: 'Locked' };
  const [y, m, d] = targetISO.split('-').map(Number);
  const target = new Date(y, m - 1, d, 0, 0, 0, 0);
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return { unlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0, label: 'Unlocked — Tap Gifts to Open!' };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    unlocked: false,
    days,
    hours,
    minutes,
    seconds,
    label: `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
  };
}
