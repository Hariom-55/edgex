import { CHATBOT_COURSES, COURSE_BY_ID } from '../data/courses.js';
import { CHATBOT_FAQS } from '../data/faqs.js';
import {
  CHATBOT_CONFIG,
  COURSE_DETAIL_QUICK_REPLIES,
  MAIN_MENU_QUICK_REPLIES,
  formatContactResponse,
  formatLocationResponse,
} from '../data/responses.js';
import {
  CHAT_STEPS,
  createInitialConversationState,
  createMessage,
  popNavigationSnapshot,
  pushNavigationSnapshot,
} from './conversationManager.js';
import { handleEnquiryStep, startEnquiryFlow } from './flowController.js';
import { matchIntent } from './intentMatcher.js';

function buildCourseListQuickReplies(includeBack = true) {
  const buttons = CHATBOT_COURSES.map((course) => ({
    id: `select-${course.id}`,
    label: course.shortName,
    action: `select_course:${course.id}`,
  }));
  if (includeBack) {
    buttons.push({ id: 'go-menu', label: 'Main Menu', action: 'main_menu' });
  }
  return buttons;
}

function buildFaqQuickReplies() {
  return [
    ...CHATBOT_FAQS.slice(0, 6).map((faq) => ({
      id: faq.id,
      label: faq.question.replace(/\?$/, ''),
      action: `faq:${faq.id}`,
    })),
    { id: 'back-menu', label: 'Main Menu', action: 'main_menu' },
  ];
}

function formatCourseAttributeText(course, intents, selectedLevel = null) {
  const parts = [];

  if (selectedLevel && course.levelDetails?.[selectedLevel]) {
    parts.push(`Level Focus (${selectedLevel}):\n${course.levelDetails[selectedLevel]}`);
  }

  if (intents.includes('course_details')) {
    parts.push(`${course.shortDescription}`);
    if (course.hasLevels && course.levels.length > 0) {
      parts.push(`Available Levels: ${course.levels.join(' · ')}`);
    }
    parts.push(`Learning Format: ${course.learningFormat}`);
  }

  if (intents.includes('course_eligibility')) {
    parts.push(`Eligibility:\n${course.eligibility}`);
  }

  if (intents.includes('course_duration')) {
    parts.push(`Duration:\n${course.duration}`);
  }

  if (intents.includes('course_fees')) {
    parts.push(`Fees Information:\n${course.fees}`);
  }

  return parts.join('\n\n');
}

function appendBotReply(state, { nextStep, nextIntent, selectedCourse = state.selectedCourse, selectedLevel = state.selectedLevel, botText, quickReplies, extras = {} }) {
  const history = pushNavigationSnapshot(state);
  return {
    nextState: {
      ...state,
      currentStep: nextStep ?? state.currentStep,
      currentIntent: nextIntent ?? state.currentIntent,
      selectedCourse,
      selectedLevel,
      previousStates: history,
      quickReplies: quickReplies || MAIN_MENU_QUICK_REPLIES,
      messages: [...state.messages, createMessage('bot', botText, extras)],
    },
  };
}

function handleActionTrigger(state, action, label = '') {
  if (action === 'main_menu' || action === 'restart') {
    if (action === 'restart') {
      return { nextState: createInitialConversationState() };
    }
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.WELCOME,
      nextIntent: 'menu',
      selectedCourse: null,
      selectedLevel: null,
      botText: 'Returning to the main menu. How would you like to proceed?',
      quickReplies: MAIN_MENU_QUICK_REPLIES,
    });
  }

  if (action === 'back') {
    const popped = popNavigationSnapshot(state);
    if (!popped) {
      return handleActionTrigger(state, 'main_menu');
    }
    return {
      nextState: {
        ...state,
        ...popped.previous,
        previousStates: popped.remainingHistory,
        messages: [
          ...state.messages,
          createMessage('bot', 'Returned to the previous step.'),
        ],
      },
    };
  }

  if (action === 'explore_courses' || action === 'course_info') {
    const intro =
      action === 'course_info'
        ? 'Select any EdgeX programme below to explore its syllabus overview, levels, eligibility, duration, and learning format:'
        : 'EdgeX Learning offers 4 specialised programmes in Mumbai (Borivali & Andheri East). Pick a programme to inspect full details:';
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.EXPLORE_COURSES,
      nextIntent: 'explore_courses',
      botText: intro,
      quickReplies: buildCourseListQuickReplies(),
      extras: {
        courseCards: CHATBOT_COURSES,
      },
    });
  }

  if (action.startsWith('select_course:')) {
    const courseId = action.split(':')[1];
    const course = COURSE_BY_ID[courseId];
    if (!course) {
      return handleActionTrigger(state, 'explore_courses');
    }
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.COURSE_INFO,
      nextIntent: 'course_details',
      selectedCourse: course.id,
      selectedLevel: null,
      botText: `Here is an overview of ${course.name}:`,
      quickReplies: COURSE_DETAIL_QUICK_REPLIES,
      extras: {
        courseDetailCard: course,
      },
    });
  }

  if (action === 'ask_eligibility' || action === 'ask_duration' || action === 'ask_fees') {
    const course = state.selectedCourse ? COURSE_BY_ID[state.selectedCourse] : null;
    if (!course) {
      return appendBotReply(state, {
        nextStep: CHAT_STEPS.EXPLORE_COURSES,
        nextIntent: action,
        botText: 'Please choose which course you want details for:',
        quickReplies: buildCourseListQuickReplies(),
      });
    }
    const intentMap = {
      ask_eligibility: 'course_eligibility',
      ask_duration: 'course_duration',
      ask_fees: 'course_fees',
    };
    const intentId = intentMap[action];
    const reply = formatCourseAttributeText(course, [intentId], state.selectedLevel);
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.COURSE_INFO,
      nextIntent: intentId,
      selectedCourse: course.id,
      botText: `${course.shortName} — ${reply}`,
      quickReplies: [
        ...COURSE_DETAIL_QUICK_REPLIES,
        { id: 'prev-step', label: 'Back', action: 'back' },
      ],
    });
  }

  if (action === 'start_enquiry' || action === 'start_enquiry_course') {
    const targetCourse = action === 'start_enquiry_course' ? state.selectedCourse : null;
    return startEnquiryFlow(state, targetCourse);
  }

  if (action === 'show_faqs') {
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.FAQ,
      nextIntent: 'faq',
      botText: 'Select a frequently asked topic below, or type your own question:',
      quickReplies: buildFaqQuickReplies(),
    });
  }

  if (action.startsWith('faq:')) {
    const faqId = action.split(':')[1];
    const faq = CHATBOT_FAQS.find((item) => item.id === faqId);
    if (faq) {
      return appendBotReply(state, {
        nextStep: CHAT_STEPS.FAQ,
        nextIntent: 'faq',
        botText: `${faq.question}\n\n${faq.answer}`,
        quickReplies: [
          ...faq.followUpActions.map((f, idx) => ({ id: `${faq.id}-fu-${idx}`, ...f })),
          { id: 'more-faqs', label: 'More FAQs', action: 'show_faqs' },
          { id: 'go-menu', label: 'Main Menu', action: 'main_menu' },
        ],
      });
    }
  }

  if (action === 'contact_info') {
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.CONTACT,
      nextIntent: 'contact',
      botText: formatContactResponse(),
      quickReplies: [
        { id: 'start-enq', label: 'Start Admission Enquiry', action: 'start_enquiry' },
        { id: 'loc-info', label: 'Centre Addresses', action: 'location_info' },
        { id: 'menu', label: 'Main Menu', action: 'main_menu' },
      ],
      extras: {
        externalLinks: [{ label: 'Go to Contact Section', route: '#contact' }],
      },
    });
  }

  if (action === 'location_info') {
    return appendBotReply(state, {
      nextStep: CHAT_STEPS.CONTACT,
      nextIntent: 'location',
      botText: formatLocationResponse(),
      quickReplies: [
        { id: 'start-enq', label: 'Start Admission Enquiry', action: 'start_enquiry' },
        { id: 'menu', label: 'Main Menu', action: 'main_menu' },
      ],
      extras: {
        externalLinks: [{ label: 'View Centres & Map Details', route: '#contact' }],
      },
    });
  }

  return appendBotReply(state, {
    botText: label
      ? `Here are the main options you can explore next:`
      : CHATBOT_CONFIG.welcomeMessage,
    quickReplies: MAIN_MENU_QUICK_REPLIES,
  });
}

/**
 * Main conversational turn processor.
 * Accepts optional quick-reply metadata ({ action, value, label }).
 */
export function processUserTurn(state, rawInput, triggerMeta = null) {
  const displayUserText = String(triggerMeta?.label || rawInput || '').trim();
  const effectiveInput = String(triggerMeta?.value || rawInput || '').trim();

  // Empty guard before appending blank user messages
  if (!displayUserText && !triggerMeta?.action) {
    return {
      nextState: {
        ...state,
        messages: [
          ...state.messages,
          createMessage(
            'bot',
            'Please type a question or choose one of the quick options below so I can help.'
          ),
        ],
      },
    };
  }

  // Handle full restart shortcut immediately
  if (triggerMeta?.action === 'restart') {
    return { nextState: createInitialConversationState() };
  }

  const stateWithUserMsg = {
    ...state,
    messages: displayUserText
      ? [...state.messages, createMessage('user', displayUserText)]
      : [...state.messages],
  };

  // Active Admission Enquiry Isolation
  if (stateWithUserMsg.enquiry.active) {
    return handleEnquiryStep(stateWithUserMsg, effectiveInput, triggerMeta?.action || null);
  }

  // Quick-reply actions
  if (triggerMeta?.action) {
    return handleActionTrigger(stateWithUserMsg, triggerMeta.action, displayUserText);
  }

  // Rule-based intent + entity recognition
  const match = matchIntent(effectiveInput, {
    selectedCourse: stateWithUserMsg.selectedCourse,
  });

  const resolvedCourse =
    match.courses[0] ||
    (stateWithUserMsg.selectedCourse ? COURSE_BY_ID[stateWithUserMsg.selectedCourse] : null);
  const effectiveLevel =
    match.selectedLevel ||
    (match.courses.length === 0 ? stateWithUserMsg.selectedLevel : null);

  // 1. Restart / Main Menu intent via typed text
  if (match.primaryIntent === 'restart') {
    return {
      nextState: createInitialConversationState(),
    };
  }

  // 2. Greeting
  if (match.primaryIntent === 'greeting') {
    return appendBotReply(stateWithUserMsg, {
      nextIntent: 'greeting',
      botText:
        "Hello! Welcome to EdgeX Learning. I'm here to help you explore 11th–12th Commerce, CA, CFA, and ACCA coaching or start an admission enquiry. What would you like to know?",
      quickReplies: MAIN_MENU_QUICK_REPLIES,
    });
  }

  // 3. Thanks
  if (match.primaryIntent === 'thanks') {
    return appendBotReply(stateWithUserMsg, {
      nextIntent: 'thanks',
      botText:
        "You're very welcome! Feel free to ask about another course, eligibility, or start an admission enquiry whenever you're ready.",
      quickReplies: stateWithUserMsg.selectedCourse
        ? COURSE_DETAIL_QUICK_REPLIES
        : MAIN_MENU_QUICK_REPLIES,
    });
  }

  // 4. Goodbye
  if (match.primaryIntent === 'goodbye') {
    return appendBotReply(stateWithUserMsg, {
      nextIntent: 'goodbye',
      botText:
        'Thank you for visiting EdgeX Learning! You can reopen this assistant anytime or reach us at +91 98200 88974 / edex@gmail.com.',
      quickReplies: [
        { id: 'restart-chat', label: 'Start New Chat', action: 'restart' },
      ],
    });
  }

  // 5. Domain recommendation (e.g. "I want to study finance") takes priority over generic explore_courses
  if (
    match.domainSuggestion &&
    (match.primaryIntent === 'domain_recommendation' || match.primaryIntent === 'explore_courses')
  ) {
    const suggested = match.domainSuggestion.courses;
    const summaryLines = suggested
      .map((c) => `• ${c.name}: ${c.shortDescription}`)
      .join('\n');
    return appendBotReply(stateWithUserMsg, {
      nextStep: CHAT_STEPS.EXPLORE_COURSES,
      nextIntent: 'explore_courses',
      botText: `For careers in ${match.domainSuggestion.domain}, EdgeX Learning offers these relevant programmes:\n\n${summaryLines}\n\nSelect any option below to inspect eligibility, duration, and pathway details:`,
      quickReplies: [
        ...suggested.map((c) => ({
          id: `dom-${c.id}`,
          label: c.shortName,
          action: `select_course:${c.id}`,
        })),
        { id: 'dom-enq', label: 'Start Admission Enquiry', action: 'start_enquiry' },
        { id: 'dom-menu', label: 'Main Menu', action: 'main_menu' },
      ],
    });
  }

  // 6. Explore courses
  if (match.primaryIntent === 'explore_courses') {
    return handleActionTrigger(stateWithUserMsg, 'explore_courses');
  }

  // 7. Admission (either general or pre-selecting detected/context course)
  if (match.primaryIntent === 'admission' && match.matchedIntents.length === 1) {
    return startEnquiryFlow(stateWithUserMsg, resolvedCourse?.id || null);
  }

  // 8. Course-specific or contextual attribute intents (supports multi-intent!)
  const courseAttributeIntents = [
    'course_details',
    'course_eligibility',
    'course_duration',
    'course_fees',
  ];
  const activeAttributeIntents = match.matchedIntents.filter((id) =>
    courseAttributeIntents.includes(id)
  );

  if (activeAttributeIntents.length > 0 || (match.courses.length > 0 && match.primaryIntent !== 'contact' && match.primaryIntent !== 'location')) {
    const intentsToAnswer =
      activeAttributeIntents.length > 0 ? activeAttributeIntents : ['course_details'];

    if (!resolvedCourse) {
      // Ambiguous query without active course context (e.g. "What are the fees?" on fresh chat)
      const faqFallback = CHATBOT_FAQS.find((f) =>
        intentsToAnswer.some((intentId) => intentId.endsWith(f.category))
      );
      const clarifyText = faqFallback
        ? `${faqFallback.answer}\n\nWhich specific course are you interested in checking?`
        : 'EdgeX offers 11th–12th Commerce, CA, CFA, and ACCA. Which course would you like details for?';

      return appendBotReply(stateWithUserMsg, {
        nextStep: CHAT_STEPS.EXPLORE_COURSES,
        nextIntent: intentsToAnswer[0],
        botText: clarifyText,
        quickReplies: buildCourseListQuickReplies(),
      });
    }

    const answerBody = formatCourseAttributeText(resolvedCourse, intentsToAnswer, effectiveLevel);
    const wantsAdmissionToo = match.matchedIntents.includes('admission');

    return appendBotReply(stateWithUserMsg, {
      nextStep: CHAT_STEPS.COURSE_INFO,
      nextIntent: intentsToAnswer[0],
      selectedCourse: resolvedCourse.id,
      selectedLevel: effectiveLevel,
      botText: `${resolvedCourse.name}\n\n${answerBody}${
        wantsAdmissionToo ? '\n\nReady to register interest? Tap "How to Apply / Enquire" below to start your guided enquiry.' : ''
      }`,
      quickReplies: COURSE_DETAIL_QUICK_REPLIES,
      extras:
        intentsToAnswer.length === 1 && intentsToAnswer[0] === 'course_details'
          ? {
              externalLinks: [
                { label: `Open ${resolvedCourse.shortName} Page`, route: resolvedCourse.route },
              ],
            }
          : {},
    });
  }

  // 9. Contact or Human Support
  if (match.primaryIntent === 'contact' || match.primaryIntent === 'human_support') {
    return appendBotReply(stateWithUserMsg, {
      nextStep: CHAT_STEPS.CONTACT,
      nextIntent: match.primaryIntent,
      botText:
        match.primaryIntent === 'human_support'
          ? `I can connect you with an EdgeX academic counsellor!\n\n${formatContactResponse()}`
          : formatContactResponse(),
      quickReplies: [
        { id: 'c-enq', label: 'Start Admission Enquiry', action: 'start_enquiry' },
        { id: 'c-loc', label: 'Centre Locations', action: 'location_info' },
        { id: 'c-menu', label: 'Main Menu', action: 'main_menu' },
      ],
      extras: {
        externalLinks: [{ label: 'Open Contact Section', route: '#contact' }],
      },
    });
  }

  // 10. Location
  if (match.primaryIntent === 'location') {
    return handleActionTrigger(stateWithUserMsg, 'location_info');
  }

  // 11. Matched FAQ
  if (match.faqMatch) {
    return handleActionTrigger(stateWithUserMsg, `faq:${match.faqMatch.id}`);
  }

  if (match.primaryIntent === 'faq') {
    return handleActionTrigger(stateWithUserMsg, 'show_faqs');
  }

  // 12. Context-preserving intelligent fallback (never drops selectedCourse or leaves user stuck)
  const fallbackIntro = stateWithUserMsg.selectedCourse
    ? `I didn't quite catch that question—if you're still checking ${
        COURSE_BY_ID[stateWithUserMsg.selectedCourse]?.shortName
      }, you can ask about its eligibility, duration, fees, or how to enquire.`
    : 'I can help with courses (11th–12th Commerce, CA, CFA, ACCA), eligibility, duration, fees information, admission enquiries, and centre details. Which would you like to explore?';

  return appendBotReply(stateWithUserMsg, {
    nextIntent: 'fallback',
    botText: `${fallbackIntro}\n\nFor anything specific that isn't covered here, our team is happy to confirm directly at +91 98200 88974 or edex@gmail.com.`,
    quickReplies: stateWithUserMsg.selectedCourse
      ? COURSE_DETAIL_QUICK_REPLIES
      : MAIN_MENU_QUICK_REPLIES,
  });
}
