import { CHATBOT_CONFIG, MAIN_MENU_QUICK_REPLIES } from '../data/responses.js';

export const CHAT_STEPS = {
  WELCOME: 'welcome',
  EXPLORE_COURSES: 'explore_courses',
  COURSE_INFO: 'course_information',
  ENQUIRY: 'enquiry',
  FAQ: 'faq',
  CONTACT: 'contact',
};

export const ENQUIRY_FIELDS = [
  'fullName',
  'mobile',
  'email',
  'course',
  'qualification',
  'message',
  'review',
];

let msgCounter = 0;

export function createMessage(sender, text, extras = {}) {
  msgCounter += 1;
  return {
    id: `msg-${Date.now()}-${msgCounter}`,
    sender, // 'bot' | 'user'
    text,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ...extras,
  };
}

export function createInitialConversationState() {
  return {
    currentIntent: 'greeting',
    selectedCourse: null,
    selectedLevel: null,
    currentStep: CHAT_STEPS.WELCOME,
    previousStates: [],
    enquiry: {
      active: false,
      fieldIndex: 0,
      editTargetField: null,
      submitting: false,
      submitted: false,
      data: {
        fullName: '',
        mobile: '',
        email: '',
        course: '',
        qualification: '',
        message: '',
      },
    },
    quickReplies: MAIN_MENU_QUICK_REPLIES,
    messages: [
      createMessage('bot', CHATBOT_CONFIG.welcomeMessage),
    ],
  };
}

/**
 * Push a light navigation snapshot onto previousStates so users can go "Back"
 * without storing unbounded message arrays inside history snapshots.
 */
export function pushNavigationSnapshot(state) {
  const snapshot = {
    currentIntent: state.currentIntent,
    selectedCourse: state.selectedCourse,
    selectedLevel: state.selectedLevel,
    currentStep: state.currentStep,
    quickReplies: state.quickReplies,
  };
  const nextHistory = [...state.previousStates.slice(-8), snapshot];
  return nextHistory;
}

export function popNavigationSnapshot(state) {
  if (!state.previousStates || state.previousStates.length === 0) {
    return null;
  }
  const previous = state.previousStates[state.previousStates.length - 1];
  return {
    previous,
    remainingHistory: state.previousStates.slice(0, -1),
  };
}
