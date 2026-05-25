import { Country, COUNTRIES, findCountry } from "./data/countries";
import { getNamePool } from "./data/names";

// =====================================================
// Random helpers (cryptographically strong when possible)
// =====================================================

const CRYPTO: Crypto | undefined =
  typeof globalThis !== "undefined" && "crypto" in globalThis
    ? (globalThis as { crypto: Crypto }).crypto
    : undefined;

function randInt(maxExclusive: number): number {
  if (CRYPTO?.getRandomValues) {
    const buf = new Uint32Array(1);
    CRYPTO.getRandomValues(buf);
    return buf[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

const pick = <T>(arr: T[]): T => arr[randInt(arr.length)];
const digit = () => randInt(10).toString();
const letter = () =>
  String.fromCharCode("A".charCodeAt(0) + randInt(26));

function digits(n: number): string {
  let out = "";
  for (let i = 0; i < n; i++) out += digit();
  return out;
}

// =====================================================
// Email
// =====================================================

const EMAIL_DOMAINS = [
  "maskly.app",
  "inbox.maskly.app",
  "tmp.maskly.app",
  "mail.maskly.app",
];

export function generateEmail(country?: Country) {
  const pool = getNamePool((country || pick(COUNTRIES)).code);
  const first = pick(pool.first).toLowerCase();
  const last = pick(pool.last).toLowerCase().replace(/[^a-z]/g, "");
  const tag = randInt(0xffff).toString(16).padStart(4, "0");
  const domain = pick(EMAIL_DOMAINS);
  return {
    email: `${first}.${last}-${tag}@${domain}`,
    expiresInSec: 600,
  };
}

// =====================================================
// Phone
// =====================================================

export function generatePhone(country: Country = pick(COUNTRIES)) {
  const subscriber = digits(country.subscriberLen);
  // group with spaces every 3-4 digits for readability
  const grouped = subscriber.replace(/(\d{3})(\d{3})(\d{0,5})/, "$1 $2 $3").trim();
  return {
    number: `${country.dial} ${grouped}`,
    e164: `${country.dial.replace("+", "")}${subscriber}`,
    country,
  };
}

// =====================================================
// Address
// =====================================================

function applyPostalFormat(format: string): string {
  if (!format) return "";
  let out = "";
  for (const ch of format) {
    if (ch === "#") out += digit();
    else if (ch === "A") out += letter();
    else out += ch;
  }
  return out;
}

export function generateAddress(country: Country = pick(COUNTRIES)) {
  const pool = getNamePool(country.code);
  const first = pick(pool.first);
  const last = pick(pool.last);
  const number = randInt(280) + 1;
  const street = pick(country.streets);
  const city = pick(country.cities);
  const postal = applyPostalFormat(country.postalFormat);

  return {
    name: `${first} ${last}`,
    line1: `${number} ${street}`,
    city,
    postal,
    country,
  };
}

// =====================================================
// Identity
// =====================================================

const BIOS = [
  "Designer & part-time barista. Lives for espresso and quiet streets.",
  "Building quiet tools for noisy problems.",
  "Long walks, slow coffee, fast feedback loops.",
  "Reads more than they write, ships more than they read.",
  "Half engineer, half writer, full-time daydreamer.",
];

export function generateIdentity(country: Country = pick(COUNTRIES)) {
  const pool = getNamePool(country.code);
  const first = pick(pool.first);
  const last = pick(pool.last);
  const year = 1970 + randInt(35);
  const month = String(randInt(12) + 1).padStart(2, "0");
  const day = String(randInt(28) + 1).padStart(2, "0");
  const gender = randInt(2) === 0 ? "Female" : "Male";

  return {
    name: `${first} ${last}`,
    firstName: first,
    lastName: last,
    dob: `${year}-${month}-${day}`,
    age: new Date().getFullYear() - year,
    gender,
    nationality: country,
    bio: pick(BIOS),
  };
}

// =====================================================
// Test cards (Luhn-valid)
// =====================================================

const CARD_BRANDS = [
  { brand: "Visa", prefix: "4", length: 16 },
  { brand: "Mastercard", prefix: "5" + (randInt(5) + 1), length: 16 },
  { brand: "Amex", prefix: "37", length: 15 },
  { brand: "Discover", prefix: "6011", length: 16 },
] as const;

function luhnCheckDigit(numberWithoutCheck: string): string {
  let sum = 0;
  let alt = true;
  for (let i = numberWithoutCheck.length - 1; i >= 0; i--) {
    let n = parseInt(numberWithoutCheck[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return ((10 - (sum % 10)) % 10).toString();
}

export function generateCard(brandIndex?: number) {
  const brand = CARD_BRANDS[brandIndex ?? randInt(CARD_BRANDS.length)];
  const partial = brand.prefix + digits(brand.length - brand.prefix.length - 1);
  const checkDigit = luhnCheckDigit(partial);
  const full = partial + checkDigit;

  // Format with spaces
  const formatted =
    brand.length === 15
      ? `${full.slice(0, 4)} ${full.slice(4, 10)} ${full.slice(10)}`
      : `${full.slice(0, 4)} ${full.slice(4, 8)} ${full.slice(8, 12)} ${full.slice(12)}`;

  const expMonth = String(randInt(12) + 1).padStart(2, "0");
  const expYear = String(28 + randInt(6));
  const cvc = brand.brand === "Amex" ? digits(4) : digits(3);

  return {
    brand: brand.brand,
    number: full,
    formatted,
    exp: `${expMonth} / ${expYear}`,
    cvc,
  };
}

// =====================================================
// Password (strong)
// =====================================================

const LOWER = "abcdefghijkmnopqrstuvwxyz";
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const SYMBOLS = "!@#$%^&*-_=+";

export type PasswordOptions = {
  length?: number;
  lowercase?: boolean;
  uppercase?: boolean;
  numbers?: boolean;
  symbols?: boolean;
};

export function generatePassword(opts: PasswordOptions = {}) {
  const {
    length = 20,
    lowercase = true,
    uppercase = true,
    numbers = true,
    symbols = true,
  } = opts;

  const sets = [
    lowercase && LOWER,
    uppercase && UPPER,
    numbers && DIGITS,
    symbols && SYMBOLS,
  ].filter(Boolean) as string[];

  const all = sets.join("");
  if (!all) return { password: "", strength: 0, entropy: 0 };

  // Ensure at least one of each selected set
  const required = sets.map((s) => s[randInt(s.length)]);
  const remaining = Array.from({ length: length - required.length }, () =>
    all[randInt(all.length)]
  );
  const arr = [...required, ...remaining];

  // Fisher–Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  const password = arr.join("");
  const entropy = Math.round(length * Math.log2(all.length));
  const strength = Math.min(4, Math.floor(entropy / 32));

  return { password, strength, entropy };
}

// =====================================================
// UUID + nanoid + JWT-ish token
// =====================================================

export function generateUUID(): string {
  if (CRYPTO?.randomUUID) return CRYPTO.randomUUID();
  // RFC4122 v4 fallback
  const bytes = new Uint8Array(16);
  if (CRYPTO?.getRandomValues) CRYPTO.getRandomValues(bytes);
  else for (let i = 0; i < 16; i++) bytes[i] = randInt(256);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const NANO_ALPHABET =
  "ModuleSymbhasOwnPrType123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_-abcdefgijkqv";

export function generateNanoid(size = 21): string {
  let out = "";
  for (let i = 0; i < size; i++) out += NANO_ALPHABET[randInt(NANO_ALPHABET.length)];
  return out;
}

function b64url(input: string): string {
  if (typeof btoa !== "undefined") {
    return btoa(input).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  return Buffer.from(input).toString("base64url");
}

export function generateJWT(): string {
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = b64url(
    JSON.stringify({
      sub: generateUUID(),
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
      iss: "maskly.app",
    })
  );
  const sig = generateNanoid(43);
  return `${header}.${payload}.${sig}`;
}

// =====================================================
// IBAN (mod-97 checksum, format-valid)
// =====================================================

function mod97(str: string): number {
  // Process in chunks to avoid overflow
  let remainder = 0;
  for (const ch of str) {
    remainder = (remainder * 10 + parseInt(ch, 10)) % 97;
  }
  return remainder;
}

function letterToNumber(ch: string): string {
  return String(ch.toUpperCase().charCodeAt(0) - 55);
}

export function generateIBAN(country: Country = pick(COUNTRIES)) {
  const length = country.ibanLength || 22;
  const bban = digits(length - 4);
  // Move country code + "00" to the end and convert letters to numbers
  const numericString =
    bban + letterToNumber(country.code[0]) + letterToNumber(country.code[1]) + "00";
  const checksum = String(98 - mod97(numericString)).padStart(2, "0");

  const iban = `${country.code}${checksum}${bban}`;
  // Group every 4 chars
  const formatted = iban.match(/.{1,4}/g)!.join(" ");
  return { iban, formatted, country };
}

// =====================================================
// Lorem & Bio
// =====================================================

const LOREM_WORDS = (
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor " +
  "incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud " +
  "exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute " +
  "irure reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur"
).split(" ");

export function generateLorem(words = 30) {
  const out: string[] = [];
  for (let i = 0; i < words; i++) out.push(pick(LOREM_WORDS));
  out[0] = out[0][0].toUpperCase() + out[0].slice(1);
  return out.join(" ") + ".";
}

const BIO_TEMPLATES = [
  "{role} based in {city}. {hobby} and {hobby2}.",
  "Building {thing} for {audience}. Quietly. {hobby}.",
  "{role}, ex-{ex}. Currently obsessed with {thing}.",
  "Mostly {hobby}, sometimes {role}. Always learning.",
];

const ROLES = ["designer", "engineer", "writer", "founder", "researcher", "creative director"];
const HOBBIES = ["long walks", "espresso", "vinyl", "film photography", "lap swimming", "type design"];
const THINGS = ["disposable identity tools", "developer infrastructure", "design systems", "AI sidekicks"];
const AUDIENCES = ["builders", "creatives", "small teams", "tinkerers"];
const EXES = ["Stripe", "Apple", "Linear", "Figma", "Vercel"];
const CITIES = ["Lahore", "Berlin", "Lisbon", "Tokyo", "New York"];

export function generateBio(): string {
  const template = pick(BIO_TEMPLATES);
  return template
    .replace("{role}", pick(ROLES))
    .replace("{hobby}", pick(HOBBIES))
    .replace("{hobby2}", pick(HOBBIES))
    .replace("{thing}", pick(THINGS))
    .replace("{audience}", pick(AUDIENCES))
    .replace("{ex}", pick(EXES))
    .replace("{city}", pick(CITIES));
}

// =====================================================
// Username
// =====================================================

const ADJECTIVES = ["quiet", "swift", "lucid", "nimble", "vivid", "atlas", "north", "ember", "lunar", "wired"];
const NOUNS = ["fox", "moth", "drift", "harbor", "echo", "cipher", "atlas", "dune", "river", "hive"];

export function generateUsername() {
  const a = pick(ADJECTIVES);
  const n = pick(NOUNS);
  const num = randInt(99) + 1;
  return {
    handle: `${a}.${n}.${num}`,
    short: `${a}${n}${num}`,
    available: ["X", "GitHub", "Instagram", "TikTok"].slice(0, randInt(4) + 1),
  };
}

// =====================================================
// Avatar (geometric SVG identicon)
// =====================================================

const AVATAR_PALETTES = [
  ["#5E5CE6", "#007AFF"],
  ["#AF52DE", "#FF2D55"],
  ["#34C759", "#00C7BE"],
  ["#FF9500", "#FF3B30"],
  ["#30B0C7", "#5E5CE6"],
  ["#FFCC00", "#FF9500"],
];

export function generateAvatar(seedString?: string) {
  const seed = (seedString || generateNanoid(8))
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const palette = AVATAR_PALETTES[seed % AVATAR_PALETTES.length];

  // 5x5 symmetric grid (mirrored on left/right)
  const cells: boolean[][] = [];
  let bits = seed;
  for (let y = 0; y < 5; y++) {
    cells[y] = [];
    for (let x = 0; x < 3; x++) {
      bits = (bits * 1664525 + 1013904223) >>> 0;
      cells[y][x] = bits % 2 === 0;
    }
    cells[y][3] = cells[y][1];
    cells[y][4] = cells[y][0];
  }

  const cellSize = 20;
  const padding = 10;
  const size = cellSize * 5 + padding * 2;
  let rects = "";
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (cells[y][x]) {
        rects += `<rect x="${padding + x * cellSize}" y="${padding + y * cellSize}" width="${cellSize}" height="${cellSize}" fill="white" opacity="0.95" rx="2"/>`;
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${palette[0]}"/>
        <stop offset="100%" stop-color="${palette[1]}"/>
      </linearGradient>
    </defs>
    <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>
    ${rects}
  </svg>`;

  return {
    svg,
    palette,
    seed: seed.toString(16),
  };
}

export { findCountry, COUNTRIES } from "./data/countries";
