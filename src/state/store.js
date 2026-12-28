// Multi-Account Vault, Holiday Profile Store & GitHub Pages Share/Gift-Drop Codec

import { GIFT_WRAPPERS, RIBBON_COLORS, GIFT_CHARMS, MUSIC_MELODIES, formatLocalISO } from '../data/holidays.js';

const STORAGE_KEY = 'gifthub_allholidays_v1';

function defaultDatabase() {
  return {
    users: [],
    hubs: [],
    currentUserId: null
  };
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultDatabase();
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      hubs: Array.isArray(parsed.hubs) ? parsed.hubs : [],
      currentUserId: parsed.currentUserId || null
    };
  } catch {
    return defaultDatabase();
  }
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function randomId(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

// Web Crypto SHA-256 with pure-JS fallback so hashing never fails in any browser context
async function hashPassword(password, salt) {
  const input = `${salt}::${password}::gifthub_pepper_v1`;
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(input);
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic 64-char hash
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

// Base64URL UTF-8 helpers for GitHub Pages URL sharing
export function toBase64Url(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function fromBase64Url(str) {
  try {
    const padded = str.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function createEmptyProfile() {
  return {
    birthDate: '',
    country: 'US',
    heritages: ['north_american'],
    traditions: ['secular'],
    relationshipStatus: 'single',
    partnerName: '',
    anniversaryDate: '',
    roles: ['celebrate_mom', 'celebrate_dad'],
    graduationDate: '',
    housewarmingDate: '',
    babyDate: '',
    petName: '',
    petDate: '',
    extraHolidayIds: [],
    customHolidays: []
  };
}

export async function signUpAccount({ displayName, username, email, password, avatarEmoji = '🎁' }) {
  const db = loadDB();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanUsername = String(username || '')
    .trim()
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9_.-]/g, '');

  if (!displayName || displayName.trim().length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (!cleanUsername || cleanUsername.length < 3) {
    throw new Error('Username must be at least 3 characters (letters, numbers, _).');
  }
  if (cleanEmail && !cleanEmail.includes('@')) {
    throw new Error('Please enter a valid email address or leave it blank.');
  }
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  if (cleanEmail && db.users.some((u) => u.email && u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Try signing in!');
  }
  if (db.users.some((u) => u.username === cleanUsername)) {
    throw new Error(`@${cleanUsername} is already taken on this device.`);
  }

  const salt = randomId('salt');
  const passwordHash = await hashPassword(password, salt);

  const newUser = {
    id: randomId('usr'),
    displayName: displayName.trim(),
    username: cleanUsername,
    email: cleanEmail,
    avatarEmoji,
    salt,
    passwordHash,
    onboardingCompleted: false,
    createdAt: new Date().toISOString(),
    profile: createEmptyProfile()
  };

  db.users.push(newUser);
  db.currentUserId = newUser.id;
  saveDB(db);
  return sanitizeUser(newUser);
}

export async function signInAccount({ identifier, password }) {
  const db = loadDB();
  const cleanId = String(identifier || '').trim().toLowerCase().replace(/^@+/, '');
  if (!cleanId) {
    throw new Error('Please enter your @username or email.');
  }
  const user = db.users.find((u) => u.username === cleanId || (u.email && u.email === cleanId));
  if (!user) {
    throw new Error('No account found with that @username or email.');
  }
  const computed = await hashPassword(password || '', user.salt);
  if (computed !== user.passwordHash) {
    throw new Error('Incorrect password. Please try again.');
  }
  db.currentUserId = user.id;
  saveDB(db);
  return sanitizeUser(user);
}

export function signOutAccount() {
  const db = loadDB();
  db.currentUserId = null;
  saveDB(db);
}

export function getCurrentUser() {
  const db = loadDB();
  if (!db.currentUserId) return null;
  const user = db.users.find((u) => u.id === db.currentUserId);
  return user ? sanitizeUser(user) : null;
}

export function listSavedAccounts() {
  const db = loadDB();
  return db.users.map((u) => ({
    id: u.id,
    displayName: u.displayName,
    username: u.username,
    email: u.email,
    avatarEmoji: u.avatarEmoji || '🎁'
  }));
}

function sanitizeUser(u) {
  const { passwordHash, salt, ...safe } = u;
  return safe;
}

export function saveUserProfile(userId, profileUpdates, markOnboardingComplete = true) {
  const db = loadDB();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('Account session not found.');

  db.users[idx].profile = {
    ...createEmptyProfile(),
    ...db.users[idx].profile,
    ...profileUpdates
  };
  if (markOnboardingComplete) {
    db.users[idx].onboardingCompleted = true;
  }
  saveDB(db);
  return sanitizeUser(db.users[idx]);
}

export function updateAccountBasics(userId, { displayName, avatarEmoji }) {
  const db = loadDB();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('Account not found.');
  if (displayName?.trim()) db.users[idx].displayName = displayName.trim();
  if (avatarEmoji) db.users[idx].avatarEmoji = avatarEmoji;
  saveDB(db);
  return sanitizeUser(db.users[idx]);
}

export function toggleExtraHoliday(userId, holidayId) {
  const db = loadDB();
  const user = db.users.find((u) => u.id === userId);
  if (!user) return null;
  const set = new Set(user.profile.extraHolidayIds || []);
  if (set.has(holidayId)) set.delete(holidayId);
  else set.add(holidayId);
  user.profile.extraHolidayIds = Array.from(set);
  saveDB(db);
  return sanitizeUser(user);
}

export function addCustomHoliday(userId, { name, date, icon, centerpiece }) {
  const db = loadDB();
  const user = db.users.find((u) => u.id === userId);
  if (!user) throw new Error('Please sign in first.');
  const custom = user.profile.customHolidays || [];
  custom.push({
    id: randomId('custom_hol'),
    name: name.trim(),
    date,
    icon: icon || '🎉',
    centerpiece: centerpiece || 'cake',
    themeColor: '#ffd43b'
  });
  user.profile.customHolidays = custom;
  saveDB(db);
  return sanitizeUser(user);
}

// --- GIFT HUBS CRUD ---

export function getUserHubs(userId) {
  const db = loadDB();
  return db.hubs.filter((h) => h.ownerId === userId);
}

export function getHubById(hubId) {
  const db = loadDB();
  return db.hubs.find((h) => h.id === hubId) || null;
}

export function getUserHubForHoliday(userId, holidayId) {
  const db = loadDB();
  return db.hubs.find((h) => h.ownerId === userId && h.holidayId === holidayId) || null;
}

export function upsertGiftHub(userId, hubData) {
  const db = loadDB();
  const user = db.users.find((u) => u.id === userId);
  if (!user) throw new Error('You must be signed in to save a Gift Hub.');

  const existingIdx = hubData.id ? db.hubs.findIndex((h) => h.id === hubData.id) : -1;
  if (existingIdx >= 0) {
    if (db.hubs[existingIdx].ownerId !== userId) {
      throw new Error('Only the hub owner can edit this Gift Hub.');
    }
    const updated = {
      ...db.hubs[existingIdx],
      title: hubData.title,
      welcomeNote: hubData.welcomeNote,
      unlockDateISO: hubData.unlockDateISO || db.hubs[existingIdx].unlockDateISO,
      design: { ...db.hubs[existingIdx].design, ...hubData.design },
      wishlist: Array.isArray(hubData.wishlist) ? hubData.wishlist : db.hubs[existingIdx].wishlist,
      updatedAt: new Date().toISOString()
    };
    db.hubs[existingIdx] = updated;
    saveDB(db);
    return updated;
  }

  const created = {
    id: randomId('hub'),
    ownerId: user.id,
    ownerName: user.displayName,
    ownerHandle: user.username,
    ownerAvatar: user.avatarEmoji || '🎁',
    holidayId: hubData.holidayId,
    holidayName: hubData.holidayName,
    holidayIcon: hubData.holidayIcon,
    centerpiece: hubData.centerpiece,
    themeColor: hubData.themeColor || '#ffd43b',
    unlockDateISO: hubData.unlockDateISO,
    title: hubData.title || `${user.displayName}'s ${hubData.holidayName}`,
    welcomeNote: hubData.welcomeNote || `Leave a wrapped gift or secret note! Everything unlocks at midnight on ${hubData.holidayName}.`,
    design: {
      style: hubData.design?.style || 'classic',
      backdrop: hubData.design?.backdrop || 'starlit',
      lights: hubData.design?.lights || 'warm_gold',
      topper: hubData.design?.topper || 'star',
      weather: hubData.design?.weather || 'sparkles'
    },
    wishlist: Array.isArray(hubData.wishlist) ? hubData.wishlist : [],
    gifts: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.hubs.push(created);
  saveDB(db);
  return created;
}

export function deleteGiftHub(userId, hubId) {
  const db = loadDB();
  const hub = db.hubs.find((h) => h.id === hubId);
  if (!hub || hub.ownerId !== userId) throw new Error('Unauthorized delete.');
  db.hubs = db.hubs.filter((h) => h.id !== hubId);
  saveDB(db);
}

export function addGiftToLocalHub(hubId, giftPayload) {
  const db = loadDB();
  const hub = db.hubs.find((h) => h.id === hubId);
  if (!hub) return null;

  // Deduplicate if importing same giftdrop ID twice
  if (giftPayload.id && hub.gifts.some((g) => g.id === giftPayload.id)) {
    return { hub, duplicate: true };
  }

  const newGift = normalizeGift(giftPayload);
  hub.gifts.push(newGift);

  if (newGift.wishlistItemId && Array.isArray(hub.wishlist)) {
    const w = hub.wishlist.find((item) => item.id === newGift.wishlistItemId);
    if (w && !w.claimedByGiftId) {
      w.claimedByGiftId = newGift.id;
    }
  }
  saveDB(db);
  return { hub, gift: newGift, duplicate: false };
}

export function normalizeGift(giftPayload) {
  return {
    id: giftPayload.id || randomId('gift'),
    senderName: (giftPayload.senderName || 'A Friend').trim(),
    mysteryMode: Boolean(giftPayload.mysteryMode),
    message: (giftPayload.message || '').trim(),
    keepsakeTag: (giftPayload.keepsakeTag || '').trim(),
    wrapperId: giftPayload.wrapperId || GIFT_WRAPPERS[0].id,
    ribbonId: giftPayload.ribbonId || RIBBON_COLORS[0].id,
    charm: giftPayload.charm || GIFT_CHARMS[0],
    melodyId: giftPayload.melodyId || MUSIC_MELODIES[0].id,
    wishlistItemId: giftPayload.wishlistItemId || '',
    slotSeed: typeof giftPayload.slotSeed === 'number' ? giftPayload.slotSeed : Math.random(),
    createdAt: giftPayload.createdAt || new Date().toISOString(),
    openedAt: giftPayload.openedAt || null
  };
}

export function markGiftUnwrapped(hubId, giftId) {
  const db = loadDB();
  const hub = db.hubs.find((h) => h.id === hubId);
  if (!hub) return null;
  const gift = hub.gifts.find((g) => g.id === giftId);
  if (gift && !gift.openedAt) {
    gift.openedAt = new Date().toISOString();
    saveDB(db);
  }
  return hub;
}

// --- GITHUB PAGES SHAREABLE URL & SEALED GIFT-DROP CODEC ---

/**
 * Encodes a public snapshot of the Gift Hub into a URL hash so any friend on GitHub Pages
 * can view the decorated centerpiece and wrap a secret gift—without leaking private message contents!
 */
export function buildPublicShareUrl(hub) {
  const snapshot = {
    v: 1,
    t: 'hub',
    id: hub.id,
    on: hub.ownerName,
    oh: hub.ownerHandle,
    oa: hub.ownerAvatar,
    hi: hub.holidayId,
    hn: hub.holidayName,
    hc: hub.holidayIcon,
    cp: hub.centerpiece,
    tc: hub.themeColor,
    ud: hub.unlockDateISO,
    ti: hub.title,
    wn: hub.welcomeNote,
    ds: hub.design,
    wl: (hub.wishlist || []).map((w) => ({
      id: w.id,
      title: w.title,
      priceTier: w.priceTier,
      link: w.link || '',
      reserved: Boolean(w.claimedByGiftId)
    })),
    // Public outer shells of gifts currently on the tree/centerpiece (zero message leak!)
    gf: (hub.gifts || []).slice(-18).map((g) => ({
      id: g.id,
      sn: g.mysteryMode ? 'Mystery Friend' : g.senderName,
      mm: g.mysteryMode,
      wr: g.wrapperId,
      rb: g.ribbonId,
      ch: g.charm,
      ss: g.slotSeed
    }))
  };
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}#share=${toBase64Url(snapshot)}`;
}

export function decodeSharedHubSnapshot(code) {
  const raw = fromBase64Url(code);
  if (!raw || raw.t !== 'hub') return null;
  return {
    id: raw.id,
    ownerId: 'remote_shared',
    ownerName: raw.on,
    ownerHandle: raw.oh,
    ownerAvatar: raw.oa || '🎁',
    holidayId: raw.hi,
    holidayName: raw.hn,
    holidayIcon: raw.hc || '🎁',
    centerpiece: raw.cp || 'fir_tree',
    themeColor: raw.tc || '#ffd43b',
    unlockDateISO: raw.ud,
    title: raw.ti,
    welcomeNote: raw.wn,
    design: raw.ds || { style: 'classic', backdrop: 'starlit', lights: 'warm_gold', topper: 'star', weather: 'sparkles' },
    wishlist: (raw.wl || []).map((w) => ({
      id: w.id,
      title: w.title,
      priceTier: w.priceTier,
      link: w.link,
      claimedByGiftId: w.reserved ? 'reserved_remote' : null
    })),
    gifts: (raw.gf || []).map((g) => ({
      id: g.id,
      senderName: g.sn,
      mysteryMode: Boolean(g.mm),
      message: '',
      keepsakeTag: '',
      wrapperId: g.wr,
      ribbonId: g.rb,
      charm: g.ch,
      melodyId: 'celestial_chime',
      slotSeed: g.ss ?? 0.5,
      isPublicShell: true
    })),
    isRemoteSnapshot: true
  };
}

/**
 * Generates a sealed Gift-Drop return link/token when a friend sends a gift over a static GitHub Pages URL.
 */
export function buildSealedGiftDropLink(hubId, gift) {
  const payload = {
    v: 1,
    t: 'drop',
    hid: hubId,
    g: normalizeGift(gift)
  };
  const token = toBase64Url(payload);
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return {
    token,
    url: `${baseUrl}#giftdrop=${token}`
  };
}

export function decodeSealedGiftDrop(inputStr) {
  if (!inputStr) return null;
  let token = inputStr.trim();
  const hashIdx = token.indexOf('#giftdrop=');
  if (hashIdx >= 0) {
    token = token.slice(hashIdx + '#giftdrop='.length).split('&')[0];
  }
  const raw = fromBase64Url(token);
  if (!raw || raw.t !== 'drop' || !raw.hid || !raw.g) return null;
  return { hubId: raw.hid, gift: normalizeGift(raw.g) };
}

// --- DEMO ACCOUNT & SAMPLE FRIEND GIFT GENERATOR ---

const SAMPLE_FRIENDS = [
  {
    senderName: 'Maya Lin',
    mysteryMode: false,
    wrapperId: 'crimson_velvet',
    ribbonId: 'gold',
    charm: '🌟',
    melodyId: 'celestial_chime',
    keepsakeTag: 'Warmest wishes & virtual hot cocoa ☕',
    message: 'You always bring so much warmth and laughter to everyone around you. Wishing you the most unforgettable celebration and a year full of magic!'
  },
  {
    senderName: 'Omar Hassan',
    mysteryMode: false,
    wrapperId: 'eidiya_chest',
    ribbonId: 'ivory',
    charm: '🌙',
    melodyId: 'lantern_oud',
    keepsakeTag: 'Golden Lantern Blessing ✨',
    message: 'May your home be filled with joy, peace, and endless blessings! Grateful for your friendship through every season—can’t wait to celebrate properly together soon.'
  },
  {
    senderName: 'Sofia Alvarez',
    mysteryMode: true,
    wrapperId: 'lavender_dream',
    ribbonId: 'rose',
    charm: '💌',
    melodyId: 'sweet_waltz',
    keepsakeTag: 'Polaroid Memory #2026 📸',
    message: 'Surprise from your secret gift sender! Thank you for always having my back this year. Here is to big dreams, cozy nights, and many more memories ahead!'
  },
  {
    senderName: 'Liam O’Connor',
    mysteryMode: false,
    wrapperId: 'emerald_pine',
    ribbonId: 'silver',
    charm: '🥂',
    melodyId: 'festive_bells',
    keepsakeTag: 'Midnight Toast Voucher 🥂',
    message: 'Counting down until midnight! Hope opening this puts a huge smile on your face—you deserve every good thing coming your way.'
  }
];

export function addSimulatedFriendGift(hubId) {
  const hub = getHubById(hubId);
  if (!hub) return null;
  const pick = SAMPLE_FRIENDS[hub.gifts.length % SAMPLE_FRIENDS.length];
  return addGiftToLocalHub(hubId, {
    ...pick,
    id: randomId('gift'),
    slotSeed: Math.random(),
    message: `${pick.message} Happy ${hub.holidayName}!`
  });
}

export async function loginOrCreateInstantDemo() {
  const db = loadDB();
  const existing = db.users.find((u) => u.username === 'alex_festive');
  if (existing) {
    db.currentUserId = existing.id;
    saveDB(db);
    return sanitizeUser(existing);
  }

  const now = new Date();
  const todayMonthDay = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const user = await signUpAccount({
    displayName: 'Alex Rivera',
    username: 'alex_festive',
    email: 'alex@gifthub.demo',
    password: 'demo-account-password',
    avatarEmoji: '✨'
  });

  // Rich multicultural demo profile so user immediately sees both an UNLOCKED celebration today & a LOCKED countdown hub!
  const updatedUser = saveUserProfile(user.id, {
    birthDate: `2001-${todayMonthDay}`, // Today's birthday so one Gift Hub is immediately UNLOCKED to unwrap!
    country: 'US',
    heritages: ['north_american', 'latin_hispanic', 'arab_mena'],
    traditions: ['secular', 'christian', 'muslim'],
    relationshipStatus: 'partnered',
    partnerName: 'Jordan',
    anniversaryDate: '2024-02-14',
    roles: ['celebrate_mom', 'celebrate_dad', 'spooky_fan', 'graduating'],
    graduationDate: `${now.getFullYear() + 1}-05-22`,
    extraHolidayIds: ['diwali', 'lunar_new_year']
  }, true);

  // Pre-build 2 showcase hubs:
  // 1) Unlocked Birthday Hub (today!) with 3 ready-to-unwrap gifts
  const bdayHub = upsertGiftHub(updatedUser.id, {
    holidayId: 'birthday',
    holidayName: 'Your Birthday',
    holidayIcon: '🎂',
    centerpiece: 'cake',
    themeColor: '#ff6b8b',
    unlockDateISO: formatLocalISO(now),
    title: "Alex's Birthday Cake Hub",
    welcomeNote: 'It’s celebration day! Tap any glowing wrapped present around the cake to untie the ribbon & read secret birthday wishes.',
    design: { style: 'cozy_pastel', backdrop: 'festival', lights: 'festive_multi', topper: 'sparkler', weather: 'confetti' },
    wishlist: [
      { id: 'w1', title: 'Wireless Noise-Canceling Headphones', priceTier: '$$$', link: '' },
      { id: 'w2', title: 'Specialty Pour-Over Coffee Beans', priceTier: '$', link: '' }
    ]
  });
  addSimulatedFriendGift(bdayHub.id);
  addSimulatedFriendGift(bdayHub.id);
  addSimulatedFriendGift(bdayHub.id);

  // 2) Locked New Year's Celebration Hub (upcoming Jan 1!) with 3 locked gifts counting down to midnight
  const nextJan1 = new Date(now.getFullYear() + (now.getMonth() === 0 && now.getDate() <= 5 ? 0 : 1), 0, 1);
  const nyHub = upsertGiftHub(updatedUser.id, {
    holidayId: 'new_year',
    holidayName: "New Year's Celebration",
    holidayIcon: '🥂',
    centerpiece: 'fireworks_tower',
    themeColor: '#ffd43b',
    unlockDateISO: formatLocalISO(nextJan1),
    title: "Alex's Midnight 2027 Capsule",
    welcomeNote: 'Drop a locked New Year wish or time-capsule gift! Everything stays sealed until the clock strikes 00:00 on Jan 1.',
    design: { style: 'midnight_neon', backdrop: 'starlit', lights: 'warm_gold', topper: 'sparkler', weather: 'confetti' },
    wishlist: [
      { id: 'ny1', title: '2027 Hardcover Daily Planner', priceTier: '$', link: '' }
    ]
  });
  addSimulatedFriendGift(nyHub.id);
  addSimulatedFriendGift(nyHub.id);
  addSimulatedFriendGift(nyHub.id);

  return updatedUser;
}

export function exportAccountBackupJSON() {
  const db = loadDB();
  return JSON.stringify(db, null, 2);
}

export function importAccountBackupJSON(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.hubs)) {
    throw new Error('Invalid GiftHub backup file.');
  }
  saveDB({
    users: parsed.users,
    hubs: parsed.hubs,
    currentUserId: parsed.currentUserId || (parsed.users[0]?.id ?? null)
  });
}
