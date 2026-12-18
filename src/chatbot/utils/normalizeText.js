const SYNONYM_MAP = {
  pls: 'please',
  plz: 'please',
  u: 'you',
  ur: 'your',
  info: 'information',
  eligiblity: 'eligibility',
  eligibilty: 'eligibility',
  eligble: 'eligible',
  qualify: 'eligibility',
  qualification: 'eligibility',
  criteria: 'eligibility',
  fee: 'fees',
  cost: 'fees',
  charges: 'fees',
  tuition: 'fees',
  price: 'fees',
  pricing: 'fees',
  program: 'programme',
  programs: 'programmes',
  cours: 'course',
  corses: 'courses',
  cource: 'course',
  enrol: 'enroll',
  enrollment: 'enrolment',
  inquire: 'enquire',
  inquiry: 'enquiry',
  msg: 'message',
  ph: 'phone',
  no: 'number',
  num: 'number',
  yr: 'year',
  yrs: 'years',
  hr: 'hours',
  hrs: 'hours',
  loc: 'location',
  addr: 'address',
  centers: 'centres',
  center: 'centre',
  branch: 'centre',
  branches: 'centres',
};

/**
 * Clean user input while preserving case-folded spacing.
 */
export function normalizeText(input = '') {
  return String(input)
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize text for intent/entity keyword matching (punctuation -> spaces,
 * common typos/synonyms expanded).
 */
export function normalizeForMatching(input = '') {
  const cleaned = normalizeText(input)
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/[/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';

  const tokens = cleaned.split(' ').map((token) => SYNONYM_MAP[token] || token);
  return tokens.join(' ');
}

export function tokenize(normalizedText = '') {
  if (!normalizedText) return [];
  return normalizedText.split(' ').filter(Boolean);
}

/**
 * Standard Levenshtein edit distance for short token spell recovery.
 */
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, idx) => idx);
  const curr = new Array(b.length + 1).fill(0);

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) {
      prev[j] = curr[j];
    }
  }

  return prev[b.length];
}

/**
 * Exact whole-phrase boundary match (avoids "hi" inside "this" or "ca" inside "call").
 */
export function containsWholePhrase(normalizedText, phrase) {
  if (!normalizedText || !phrase) return false;
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i');
  return pattern.test(normalizedText);
}

/**
 * Checks whether any token matches the target within a small edit distance.
 * Enforces minimum length >= 4 for fuzzy matching so short tokens like "ca" or "hi"
 * never falsely fuzzy-match unrelated short words.
 */
export function hasFuzzyToken(tokens, target, maxDistance = 1) {
  if (!target || tokens.length === 0) return false;
  if (tokens.includes(target)) return true;
  if (target.length < 4) return false;

  const allowedDist = target.length >= 7 ? Math.min(2, maxDistance) : maxDistance;
  return tokens.some((token) => {
    if (token.length < 4) return false;
    if (Math.abs(token.length - target.length) > allowedDist) return false;
    return levenshtein(token, target) <= allowedDist;
  });
}
