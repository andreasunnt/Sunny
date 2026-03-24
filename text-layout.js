const text = ($json.riga1 || '').trim().replace(/\s+/g, ' ');
// =========================
// CONFIG
// =========================
const CFG = {
  BOX: {
    left: 110,
    right: 1888,
    y: 540,
  },
  FONT: {
    base: 144,
    softMin: 138,
    hardMin: 132,
    ref: 150,
  },
  LIMITS: {
    noShrink: 1180,
    soft: 1520,
    hard: 1710,
  },
  SAFETY: {
    allUpper: 0.04,
    mixedCase: 0.02,
    space1: 0.015,
    space2: 0.015,
    space3: 0.015,
    digit1: 0.01,
    digit2: 0.01,
    len22: 0.015,
    len28: 0.015,
    len34: 0.015,
  },
  BLEND: {
    base: 0.12,
    max: 0.28,
    byWords: [
      { min: 2, add: 0.03 },
      { min: 3, add: 0.03 },
      { min: 4, add: 0.02 },
    ],
    mixedCase: 0.03,
    lowerAfterFirst1: 0.02,
    shortMiddle1: 0.02,
    digit1: 0.01,
    shortHeadLongTail: 0.04,
    veryShortHeadLongTail: 0.05,
  },
  SHIFT: {
    byWords: [
      { min: 2, add: -2 },
      { min: 3, add: -2 },
      { min: 4, add: -2 },
      { min: 5, add: -2 },
    ],
    mixedCase: -3,
    lowerAfterFirst1: -2,
    lowerAfterFirst2: -2,
    shortMiddle1: -2,
    shortMiddle2: -2,
    digit1: -1,
    digit2: -1,
    endsWithDigit: -2,
    bySpaces: [
      { min: 2, add: -1 },
      { min: 3, add: -1 },
      { min: 4, add: -1 },
    ],
    byOccupancy: [
      { min: 0.58, add: -1 },
      { min: 0.66, add: -2 },
      { min: 0.74, add: -3 },
      { min: 0.82, add: -4 },
    ],
    byLength: [
      { min: 24, add: -2 },
      { min: 30, add: -2 },
      { min: 36, add: -2 },
    ],
    singleWordShort1: 3,
    singleWordShort2: 2,
  },
  HEAD_TAIL: {
    shortHeadLen: 4,
    veryShortHeadLen: 2,
    longTailAfterShort: 12,
    longTailAfterVeryShort: 16,
    shortHeadShift: -6,
    veryShortHeadShift: -10,
    tailVsHeadMassScale: -26, // negativo = più a sinistra se la coda pesa di più
  },
  WIDTHS: {
    'A': 66, 'B': 66, 'C': 68, 'D': 71, 'E': 57, 'F': 54, 'G': 72,
    'H': 72, 'I': 31, 'J': 39, 'K': 66, 'L': 53, 'M': 90, 'N': 73,
    'O': 74, 'P': 63, 'Q': 75, 'R': 66, 'S': 61, 'T': 55, 'U': 72,
    'V': 66, 'W': 96, 'X': 67, 'Y': 65, 'Z': 60,
    'a': 49, 'b': 51, 'c': 45, 'd': 51, 'e': 48, 'f': 29, 'g': 50,
    'h': 50, 'i': 22, 'j': 24, 'k': 47, 'l': 22, 'm': 76, 'n': 50,
    'o': 50, 'p': 51, 'q': 51, 'r': 33, 's': 42, 't': 30, 'u': 50,
    'v': 46, 'w': 69, 'x': 45, 'y': 46, 'z': 42,
    '0': 71, '1': 48, '2': 63, '3': 64, '4': 67, '5': 63, '6': 68, '7': 61, '8': 68, '9': 68,
    ' ': 22,
    '-': 20,
    '\u2019': 10,
    '\'': 10,
    '.': 11,
    ',': 12,
    ':': 12,
    ';': 12,
    '/': 28,
    '&': 74
  },
  MASS: {
    'A': 0.92, 'B': 0.95, 'C': 0.96, 'D': 0.98, 'E': 0.86, 'F': 0.82, 'G': 1.00,
    'H': 0.96, 'I': 0.45, 'J': 0.55, 'K': 0.90, 'L': 0.72, 'M': 1.10, 'N': 0.98,
    'O': 1.02, 'P': 0.86, 'Q': 1.03, 'R': 0.91, 'S': 0.88, 'T': 0.74, 'U': 0.96,
    'V': 0.90, 'W': 1.12, 'X': 0.90, 'Y': 0.84, 'Z': 0.82,
    'a': 0.86, 'b': 0.88, 'c': 0.78, 'd': 0.88, 'e': 0.82, 'f': 0.52, 'g': 0.88,
    'h': 0.86, 'i': 0.38, 'j': 0.40, 'k': 0.80, 'l': 0.36, 'm': 1.06, 'n': 0.84,
    'o': 0.86, 'p': 0.88, 'q': 0.88, 'r': 0.58, 's': 0.72, 't': 0.50, 'u': 0.84,
    'v': 0.78, 'w': 1.00, 'x': 0.76, 'y': 0.78, 'z': 0.72,
    '0': 0.92, '1': 0.62, '2': 0.82, '3': 0.84, '4': 0.86, '5': 0.82, '6': 0.88, '7': 0.78, '8': 0.90, '9': 0.88,
    ' ': 0.02,
    '-': 0.12,
    '\u2019': 0.05,
    '\'': 0.05,
    '.': 0.04,
    ',': 0.05,
    ':': 0.05,
    ';': 0.05,
    '/': 0.16,
    '&': 0.92
  },
  KERN: {
    'AV': -8, 'AW': -10, 'AY': -10,
    'FA': -5, 'FR': -4,
    'LA': -3, 'LT': -2, 'LV': -3, 'LY': -4,
    'TA': -8, 'TO': -6, 'TR': -5, 'TY': -6,
    'VA': -6, 'VO': -3,
    'WA': -6, 'WO': -3,
    'YA': -7, 'YO': -4,
    'To': -5, 'Ta': -5, 'Te': -2,
    'Vo': -3, 'Va': -4,
    'Wo': -3, 'Wa': -4,
    'Yo': -4, 'Ya': -5
  }
};
// =========================
// HELPERS
// =========================
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
function w(ch) {
  return CFG.WIDTHS[ch] ?? 56;
}
function m(ch) {
  return CFG.MASS[ch] ?? 0.82;
}
function addIfMin(value, min, add) {
  return value >= min ? add : 0;
}
// =========================
// DERIVED
// =========================
const BOX_LEFT = CFG.BOX.left;
const BOX_RIGHT = CFG.BOX.right;
const BOX_WIDTH = BOX_RIGHT - BOX_LEFT + 1;
const BOX_CENTER = Math.round((BOX_LEFT + BOX_RIGHT) / 2);
const Y_FIXED = CFG.BOX.y;
const BASE_SIZE = CFG.FONT.base;
const SOFT_MIN_SIZE = CFG.FONT.softMin;
const HARD_MIN_SIZE = CFG.FONT.hardMin;
const REF_SIZE = CFG.FONT.ref;
const NO_SHRINK_LIMIT = CFG.LIMITS.noShrink;
const SOFT_LIMIT = CFG.LIMITS.soft;
const HARD_LIMIT = CFG.LIMITS.hard;
// =========================
// TEXT ANALYSIS
// =========================
const spaces = (text.match(/ /g) || []).length;
const digits = (text.match(/[0-9]/g) || []).length;
const uppers = (text.match(/[A-Z\u00C0-\u00D6\u00D8-\u00DE]/g) || []).length;
const lowers = (text.match(/[a-z\u00E0-\u00F6\u00F8-\u00FF]/g) || []).length;
const wordsArr = text.length ? text.split(' ').filter(Boolean) : [];
const words = wordsArr.length;
const allUpper = lowers === 0 && uppers > 0;
const mixedCase = uppers > 0 && lowers > 0;
const endsWithDigit = /[0-9]$/.test(text);
const firstWord = wordsArr[0] || '';
const lastWord = wordsArr[wordsArr.length - 1] || '';
const firstWordLen = firstWord.length;
const lastWordLen = lastWord.length;
const lowerWordsAfterFirst = wordsArr.slice(1).filter(v => /[a-z\u00E0-\u00F6\u00F8-\u00FF]/.test(v)).length;
const shortMiddleWords = wordsArr.slice(1, -1).filter(v => v.length <= 3).length;
const firstWordShort = firstWordLen <= CFG.HEAD_TAIL.shortHeadLen;
const firstWordVeryShort = firstWordLen <= CFG.HEAD_TAIL.veryShortHeadLen;
const afterFirstText = wordsArr.slice(1).join(' ');
const afterFirstLen = afterFirstText.length;
// =========================
// ADVANCE + CENTERS
// =========================
let cursor = 0;
let rawAdvance = 0;
let glyphWeightedCenterSum = 0;
let totalGlyphMass = 0;
let currentWordMass = 0;
let currentWordCenterMass = 0;
const wordCenters = [];
const wordWeights = [];
const wordMasses = [];
for (let i = 0; i < text.length; i++) {
  const ch = text[i];
  const width = w(ch);
  const mass = width * m(ch);
  const glyphCenter = cursor + (width / 2);
  glyphWeightedCenterSum += glyphCenter * mass;
  totalGlyphMass += mass;
  if (ch !== ' ') {
    currentWordMass += mass;
    currentWordCenterMass += glyphCenter * mass;
  }
  let advance = width;
  if (i < text.length - 1) {
    const pair = ch + text[i + 1];
    if (pair in CFG.KERN) advance += CFG.KERN[pair];
  }
  cursor += advance;
  rawAdvance += advance;
  if (ch === ' ' || i === text.length - 1) {
    if (currentWordMass > 0) {
      wordCenters.push(currentWordCenterMass / currentWordMass);
      wordWeights.push(Math.sqrt(currentWordMass));
      wordMasses.push(currentWordMass);
    }
    currentWordMass = 0;
    currentWordCenterMass = 0;
  }
}
const glyphVisualCenter = totalGlyphMass > 0 ? glyphWeightedCenterSum / totalGlyphMass : rawAdvance / 2;
let wordWeightedSum = 0;
let wordWeightTotal = 0;
for (let i = 0; i < wordCenters.length; i++) {
  wordWeightedSum += wordCenters[i] * wordWeights[i];
  wordWeightTotal += wordWeights[i];
}
const avgWordCenter = wordWeightTotal > 0 ? wordWeightedSum / wordWeightTotal : glyphVisualCenter;
// =========================
// SAFETY FACTOR
// =========================
let safetyFactor = 1.00;
if (allUpper) safetyFactor += CFG.SAFETY.allUpper;
if (mixedCase) safetyFactor += CFG.SAFETY.mixedCase;
if (spaces >= 1) safetyFactor += CFG.SAFETY.space1;
if (spaces >= 2) safetyFactor += CFG.SAFETY.space2;
if (spaces >= 3) safetyFactor += CFG.SAFETY.space3;
if (digits >= 1) safetyFactor += CFG.SAFETY.digit1;
if (digits >= 2) safetyFactor += CFG.SAFETY.digit2;
if (text.length >= 22) safetyFactor += CFG.SAFETY.len22;
if (text.length >= 28) safetyFactor += CFG.SAFETY.len28;
if (text.length >= 34) safetyFactor += CFG.SAFETY.len34;
const correctedAdvance = rawAdvance * safetyFactor;
const widthAtBase = correctedAdvance * (BASE_SIZE / REF_SIZE);
// =========================
// FONT SIZE
// =========================
let fontSize = BASE_SIZE;
if (widthAtBase <= NO_SHRINK_LIMIT) {
  fontSize = BASE_SIZE;
} else if (widthAtBase <= SOFT_LIMIT) {
  const ratio = (widthAtBase - NO_SHRINK_LIMIT) / (SOFT_LIMIT - NO_SHRINK_LIMIT);
  fontSize = Math.round(BASE_SIZE - ((BASE_SIZE - SOFT_MIN_SIZE) * ratio));
} else {
  fontSize = Math.floor(BASE_SIZE * (HARD_LIMIT / widthAtBase));
  if (fontSize < HARD_MIN_SIZE) fontSize = HARD_MIN_SIZE;
}
const scale = fontSize / REF_SIZE;
const scaledAdvance = correctedAdvance * scale;
// =========================
// CENTER BLEND
// =========================
let blend = CFG.BLEND.base;
CFG.BLEND.byWords.forEach(b => {
  if (words >= b.min) blend += b.add;
});
if (mixedCase) blend += CFG.BLEND.mixedCase;
if (lowerWordsAfterFirst >= 1) blend += CFG.BLEND.lowerAfterFirst1;
if (shortMiddleWords >= 1) blend += CFG.BLEND.shortMiddle1;
if (digits >= 1) blend += CFG.BLEND.digit1;
if (firstWordShort && afterFirstLen >= CFG.HEAD_TAIL.longTailAfterShort) blend += CFG.BLEND.shortHeadLongTail;
if (firstWordVeryShort && afterFirstLen >= CFG.HEAD_TAIL.longTailAfterVeryShort) blend += CFG.BLEND.veryShortHeadLongTail;
blend = clamp(blend, CFG.BLEND.base, CFG.BLEND.max);
const blendedCenter =
  ((glyphVisualCenter * (1 - blend)) + (avgWordCenter * blend))
  * safetyFactor
  * scale;
// =========================
// BASE X
// =========================
let x = Math.round(BOX_CENTER - blendedCenter);
// =========================
// GENERAL PROFILE SHIFT
// =========================
let profileShift = 0;
CFG.SHIFT.byWords.forEach(b => {
  if (words >= b.min) profileShift += b.add;
});
if (mixedCase) profileShift += CFG.SHIFT.mixedCase;
if (lowerWordsAfterFirst >= 1) profileShift += CFG.SHIFT.lowerAfterFirst1;
if (lowerWordsAfterFirst >= 2) profileShift += CFG.SHIFT.lowerAfterFirst2;
if (shortMiddleWords >= 1) profileShift += CFG.SHIFT.shortMiddle1;
if (shortMiddleWords >= 2) profileShift += CFG.SHIFT.shortMiddle2;
if (digits >= 1) profileShift += CFG.SHIFT.digit1;
if (digits >= 2) profileShift += CFG.SHIFT.digit2;
if (endsWithDigit) profileShift += CFG.SHIFT.endsWithDigit;
CFG.SHIFT.bySpaces.forEach(b => {
  if (spaces >= b.min) profileShift += b.add;
});
const occupancy = scaledAdvance / BOX_WIDTH;
CFG.SHIFT.byOccupancy.forEach(b => {
  if (occupancy >= b.min) profileShift += b.add;
});
CFG.SHIFT.byLength.forEach(b => {
  if (text.length >= b.min) profileShift += b.add;
});
// =========================
// STRUCTURAL HEAD/TAIL CONTROL
// =========================
const totalWordMass = wordMasses.reduce((a, b) => a + b, 0) || 1;
const firstShare = wordMasses.length ? wordMasses[0] / totalWordMass : 1;
const lastShare = wordMasses.length ? wordMasses[wordMasses.length - 1] / totalWordMass : 1;
const tailVsHead = lastShare - firstShare;
// regola generale: se la coda pesa più della testa, sposta a sinistra
profileShift += Math.round(tailVsHead * CFG.HEAD_TAIL.tailVsHeadMassScale);
// regola generale short-head + long-tail
if (firstWordShort && afterFirstLen >= CFG.HEAD_TAIL.longTailAfterShort) {
  profileShift += CFG.HEAD_TAIL.shortHeadShift;
}
if (firstWordVeryShort && afterFirstLen >= CFG.HEAD_TAIL.longTailAfterVeryShort) {
  profileShift += CFG.HEAD_TAIL.veryShortHeadShift;
}
// singola parola corta
if (words === 1 && scaledAdvance < 420) profileShift += CFG.SHIFT.singleWordShort1;
else if (words === 1 && scaledAdvance < 520) profileShift += CFG.SHIFT.singleWordShort2;
x += profileShift;
// =========================
// CLAMP
// =========================
if (x < BOX_LEFT) x = BOX_LEFT;
if (x > BOX_RIGHT - Math.round(scaledAdvance)) {
  x = BOX_RIGHT - Math.round(scaledAdvance);
}
let layoutStatus = 'AUTO_OK';
if (fontSize <= HARD_MIN_SIZE && widthAtBase > HARD_LIMIT) {
  layoutStatus = 'CHECK_VISIVO';
}
return {
  json: {
    ...$json,
    r1_text_normalized: text,
    r1_font_size: fontSize,
    r1_x: x,
    r1_y: Y_FIXED,
    r1_raw_advance: Math.round(rawAdvance),
    r1_corrected_advance: Math.round(correctedAdvance),
    r1_scaled_advance: Math.round(scaledAdvance),
    r1_glyph_center: Math.round(glyphVisualCenter),
    r1_word_center: Math.round(avgWordCenter),
    r1_blended_center: Math.round(blendedCenter),
    r1_spaces: spaces,
    r1_digits: digits,
    r1_words: words,
    r1_profile_shift: profileShift,
    r1_safety_factor: Number(safetyFactor.toFixed(2)),
    r1_layout_status: layoutStatus
  },
  binary: $binary,
};
