import { CHATBOT_COURSES, findCoursesByDomain } from '../data/courses.js';
import { CHATBOT_FAQS } from '../data/faqs.js';
import { CHATBOT_INTENTS } from '../data/intents.js';
import {
  containsWholePhrase,
  hasFuzzyToken,
  levenshtein,
  normalizeForMatching,
  tokenize,
} from '../utils/normalizeText.js';

const TYPO_COURSE_MAP = {
  cffa: 'cfa',
  cfas: 'cfa',
  acaa: 'acca',
  accaa: 'acca',
  commrce: 'commerce',
  comerce: 'commerce',
  charterd: 'ca',
  chartred: 'ca',
  accountncy: 'ca',
};

const LEVEL_PATTERNS = [
  { courseId: 'commerce', level: '11th Standard (FYJC)', patterns: ['11th', 'std 11', 'xi', 'fyjc'] },
  { courseId: 'commerce', level: '12th Standard (SYJC)', patterns: ['12th', 'std 12', 'xii', 'syjc'] },
  { courseId: 'ca', level: 'CA Foundation', patterns: ['ca foundation', 'foundation'] },
  { courseId: 'ca', level: 'CA Intermediate', patterns: ['ca inter', 'ca intermediate', 'inter', 'intermediate'] },
  { courseId: 'ca', level: 'CA Final', patterns: ['ca final', 'final'] },
  { courseId: 'cfa', level: 'CFA Level 1', patterns: ['level 1', 'l1', 'level one'] },
  { courseId: 'cfa', level: 'CFA Level 2', patterns: ['level 2', 'l2', 'level two'] },
  { courseId: 'cfa', level: 'CFA Level 3', patterns: ['level 3', 'l3', 'level three'] },
  { courseId: 'acca', level: 'Applied Knowledge', patterns: ['applied knowledge', 'knowledge level'] },
  { courseId: 'acca', level: 'Applied Skills', patterns: ['applied skills', 'skills level'] },
  { courseId: 'acca', level: 'Strategic Professional', patterns: ['strategic professional', 'professional level'] },
];

const DOMAIN_HINTS = ['finance', 'investment', 'accounting', 'audit', 'tax', 'taxation', 'commerce', 'valuation', 'portfolio'];

export function extractCourseEntities(normalized, tokens) {
  const matchedCourses = [];

  for (const course of CHATBOT_COURSES) {
    let score = 0;

    for (const alias of course.aliases) {
      if (containsWholePhrase(normalized, alias)) {
        score = Math.max(score, alias.includes(' ') ? 5 : 4);
      }
    }

    if (score === 0) {
      for (const token of tokens) {
        if (TYPO_COURSE_MAP[token] === course.id) {
          score = 3;
          break;
        }
      }
    }

    if (score === 0) {
      const fuzzyMatch =
        course.fuzzyTargets.some((target) => hasFuzzyToken(tokens, target, 2)) ||
        course.aliases.some(
          (alias) => !alias.includes(' ') && alias.length >= 4 && hasFuzzyToken(tokens, alias, 1)
        );
      if (fuzzyMatch) {
        score = 2;
      }
    }

    if (score > 0) {
      matchedCourses.push({ course, score });
    }
  }

  matchedCourses.sort((a, b) => b.score - a.score);
  return matchedCourses.map((entry) => entry.course);
}

export function extractLevelEntity(normalized, preferredCourseId = null) {
  for (const entry of LEVEL_PATTERNS) {
    if (preferredCourseId && entry.courseId !== preferredCourseId) continue;
    if (entry.patterns.some((p) => containsWholePhrase(normalized, p))) {
      return { courseId: entry.courseId, level: entry.level };
    }
  }
  return null;
}

export function extractDomainSuggestions(tokens) {
  for (const token of tokens) {
    const matchedDomain = DOMAIN_HINTS.find(
      (hint) => token === hint || (token.length >= 5 && levenshtein(token, hint) <= 1)
    );
    if (matchedDomain) {
      return {
        domain: matchedDomain,
        courses: findCoursesByDomain(matchedDomain === 'taxation' ? 'tax' : matchedDomain),
      };
    }
  }
  return null;
}

export function findBestFaqMatch(normalized, tokens) {
  let bestFaq = null;
  let bestScore = 0;

  for (const faq of CHATBOT_FAQS) {
    let score = 0;
    for (const kw of faq.keywords) {
      if (containsWholePhrase(normalized, kw)) {
        score += kw.includes(' ') ? 4 : 2.5;
      } else if (!kw.includes(' ') && hasFuzzyToken(tokens, kw, 1)) {
        score += 1.5;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }

  return bestScore >= 2 ? bestFaq : null;
}

/**
 * Matches user text against rule-based intents and extracts entities.
 */
export function matchIntent(rawInput = '', context = {}) {
  const normalized = normalizeForMatching(rawInput);
  const tokens = tokenize(normalized);

  if (!normalized || tokens.length === 0) {
    return {
      primaryIntent: 'empty',
      matchedIntents: [],
      courses: [],
      selectedLevel: null,
      domainSuggestion: null,
      faqMatch: null,
      normalized,
    };
  }

  const courses = extractCourseEntities(normalized, tokens);
  const primaryCourseId = courses[0]?.id || context.selectedCourse || null;
  const levelEntity = extractLevelEntity(normalized, primaryCourseId);

  if (levelEntity && courses.length === 0) {
    const inferredCourse = CHATBOT_COURSES.find((c) => c.id === levelEntity.courseId);
    if (inferredCourse) courses.push(inferredCourse);
  }

  const scoredIntents = [];

  for (const intent of CHATBOT_INTENTS) {
    let score = 0;

    for (const phrase of intent.phrases) {
      if (containsWholePhrase(normalized, phrase)) {
        score += phrase.split(' ').length >= 2 ? 5 : 4;
      }
    }

    for (const tok of intent.tokens) {
      if (tokens.includes(tok)) {
        score += 2.5;
      }
    }

    for (const fTok of intent.fuzzyTokens) {
      if (!tokens.includes(fTok) && hasFuzzyToken(tokens, fTok, 1)) {
        score += 1.6;
      }
    }

    if (score > 0) {
      scoredIntents.push({
        id: intent.id,
        score,
        priority: intent.priority,
      });
    }
  }

  // If user named a course without another specific intent, treat as course_details
  if (courses.length > 0 && scoredIntents.length === 0) {
    scoredIntents.push({ id: 'course_details', score: 4, priority: 7 });
  }

  // Notice: "I want to study finance" without a specific course -> explore_courses / domain suggestion
  const domainSuggestion = courses.length === 0 ? extractDomainSuggestions(tokens) : null;
  const faqMatch = findBestFaqMatch(normalized, tokens);

  scoredIntents.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.priority - a.priority;
  });

  // Collect companion course-attribute intents when multiple questions appear together
  const courseSubIntents = ['course_eligibility', 'course_duration', 'course_fees', 'course_details', 'admission'];
  const secondaryIntents = scoredIntents
    .filter((item) => item.score >= 2.4 && courseSubIntents.includes(item.id))
    .map((item) => item.id);

  let primaryIntent = scoredIntents[0]?.id || 'fallback';

  // Disambiguate "tell me about your courses" vs "tell me about CA"
  if (primaryIntent === 'course_details' && courses.length === 0 && !context.selectedCourse) {
    if (containsWholePhrase(normalized, 'courses') || containsWholePhrase(normalized, 'programmes')) {
      primaryIntent = 'explore_courses';
    }
  }

  if (primaryIntent === 'fallback' && domainSuggestion) {
    primaryIntent = 'domain_recommendation';
  }

  return {
    primaryIntent,
    matchedIntents: secondaryIntents.length > 1 ? secondaryIntents : [primaryIntent],
    courses,
    selectedLevel: levelEntity?.level || null,
    domainSuggestion,
    faqMatch,
    normalized,
  };
}
