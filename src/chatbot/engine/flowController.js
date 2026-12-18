import { CHATBOT_COURSES, COURSE_BY_ID } from '../data/courses.js';
import { MAIN_MENU_QUICK_REPLIES } from '../data/responses.js';
import { buildMailtoEnquiryUrl } from '../services/enquiryService.js';
import { containsWholePhrase, normalizeForMatching, tokenize } from '../utils/normalizeText.js';
import {
  validateEmail,
  validateFullName,
  validateIndianMobile,
  validateOptionalMessage,
  validateQualification,
} from '../utils/validators.js';
import { CHAT_STEPS, createMessage } from './conversationManager.js';
import { extractCourseEntities } from './intentMatcher.js';

const ENQUIRY_STEP_ORDER = ['fullName', 'mobile', 'email', 'course', 'qualification', 'message', 'review'];

const FIELD_LABELS = {
  fullName: 'Full Name',
  mobile: 'Mobile Number',
  email: 'Email Address',
  course: 'Course of Interest',
  qualification: 'Current Qualification',
  message: 'Additional Message',
};

const QUALIFICATION_REPLIES = [
  { id: 'q-10th', label: '10th Completed', value: '10th Completed' },
  { id: 'q-11-12', label: '11th / 12th Commerce', value: '11th / 12th Commerce' },
  { id: 'q-ug', label: 'Pursuing Graduation', value: 'Pursuing Graduation' },
  { id: 'q-grad', label: 'Graduate', value: 'Graduate' },
  { id: 'q-work', label: 'Working Professional', value: 'Working Professional' },
];

function getCourseQuickReplies(preselectedCourseId) {
  const courseButtons = CHATBOT_COURSES.map((c) => ({
    id: `enq-course-${c.id}`,
    label: c.shortName,
    value: c.name,
  }));

  if (preselectedCourseId && COURSE_BY_ID[preselectedCourseId]) {
    const pre = COURSE_BY_ID[preselectedCourseId];
    return [
      { id: `enq-keep-${pre.id}`, label: `Continue with ${pre.shortName}`, value: pre.name },
      ...courseButtons.filter((b) => b.value !== pre.name),
    ];
  }

  return courseButtons;
}

export function getPromptForEnquiryField(field, state) {
  const nameFirst = state.enquiry.data.fullName
    ? state.enquiry.data.fullName.split(' ')[0]
    : '';
  const navActions =
    field === 'fullName'
      ? [{ id: 'enq-cancel', label: 'Cancel Enquiry', action: 'enquiry_cancel' }]
      : [
          { id: 'enq-back', label: 'Go Back', action: 'enquiry_back' },
          { id: 'enq-cancel', label: 'Cancel Enquiry', action: 'enquiry_cancel' },
        ];

  switch (field) {
    case 'fullName':
      return {
        text: "I'd be happy to help you with an admission enquiry. Let's take a few details step by step.\n\n1/6 — May I know your full name?",
        quickReplies: navActions,
      };
    case 'mobile':
      return {
        text: `Thanks${nameFirst ? `, ${nameFirst}` : ''}! 2/6 — What is your 10-digit Indian mobile number?`,
        quickReplies: navActions,
      };
    case 'email':
      return {
        text: '3/6 — Please share your email address so our team can send details if needed.',
        quickReplies: navActions,
      };
    case 'course':
      return {
        text: '4/6 — Which course are you interested in?',
        quickReplies: [...getCourseQuickReplies(state.selectedCourse), ...navActions],
      };
    case 'qualification':
      return {
        text: '5/6 — What is your current educational qualification?',
        quickReplies: [...QUALIFICATION_REPLIES, ...navActions],
      };
    case 'message':
      return {
        text: '6/6 — Any preferred centre (Borivali or Andheri East) or additional question? (Optional)',
        quickReplies: [
          { id: 'enq-skip', label: 'Skip Message', value: 'skip' },
          ...navActions,
        ],
      };
    case 'review':
    default:
      return {
        text: 'Please review your enquiry details below before confirming:',
        enquirySummary: { ...state.enquiry.data },
        quickReplies: [
          { id: 'enq-confirm', label: 'Confirm & Submit', action: 'enquiry_confirm' },
          { id: 'edit-name', label: 'Edit Name', action: 'enquiry_edit:fullName' },
          { id: 'edit-mobile', label: 'Edit Mobile', action: 'enquiry_edit:mobile' },
          { id: 'edit-email', label: 'Edit Email', action: 'enquiry_edit:email' },
          { id: 'edit-course', label: 'Edit Course', action: 'enquiry_edit:course' },
          { id: 'edit-qual', label: 'Edit Qualification', action: 'enquiry_edit:qualification' },
          { id: 'edit-msg', label: 'Edit Message', action: 'enquiry_edit:message' },
          { id: 'enq-cancel', label: 'Cancel Enquiry', action: 'enquiry_cancel' },
        ],
      };
  }
}

export function startEnquiryFlow(state, prefillCourseId = null) {
  const courseIdToUse = prefillCourseId || state.selectedCourse || null;
  const courseObj = courseIdToUse ? COURSE_BY_ID[courseIdToUse] : null;
  const nextState = {
    ...state,
    currentIntent: 'admission',
    currentStep: CHAT_STEPS.ENQUIRY,
    selectedCourse: courseIdToUse || state.selectedCourse,
    enquiry: {
      active: true,
      fieldIndex: 0,
      editTargetField: null,
      submitting: false,
      submitted: false,
      data: {
        fullName: '',
        mobile: '',
        email: '',
        course: courseObj ? courseObj.name : '',
        qualification: '',
        message: '',
      },
    },
  };

  const prompt = getPromptForEnquiryField('fullName', nextState);
  return {
    nextState: {
      ...nextState,
      quickReplies: prompt.quickReplies,
      messages: [...state.messages, createMessage('bot', prompt.text)],
    },
  };
}

export function cancelEnquiryFlow(state) {
  const nextState = {
    ...state,
    currentStep: CHAT_STEPS.WELCOME,
    currentIntent: 'menu',
    enquiry: {
      ...state.enquiry,
      active: false,
      fieldIndex: 0,
      editTargetField: null,
      submitting: false,
    },
    quickReplies: MAIN_MENU_QUICK_REPLIES,
    messages: [
      ...state.messages,
      createMessage(
        'bot',
        'No problem — your admission enquiry has been cancelled and no details were submitted. How else can I assist you today?'
      ),
    ],
  };

  return { nextState };
}

function resolveCourseInput(rawText) {
  const normalized = normalizeForMatching(rawText);
  const tokens = tokenize(normalized);
  const matched = extractCourseEntities(normalized, tokens);
  if (matched.length > 0) {
    return { valid: true, value: matched[0].name, courseId: matched[0].id };
  }

  const trimmed = String(rawText).trim();
  if (trimmed.length >= 2) {
    const exactByName = CHATBOT_COURSES.find(
      (c) =>
        c.name.toLowerCase() === trimmed.toLowerCase() ||
        c.shortName.toLowerCase() === trimmed.toLowerCase()
    );
    if (exactByName) {
      return { valid: true, value: exactByName.name, courseId: exactByName.id };
    }
  }

  return {
    valid: false,
    error:
      'Please choose one of our programmes: 11th & 12th Commerce, Chartered Accountancy (CA), CFA, or ACCA.',
  };
}

/**
 * Handles active guided admission enquiry steps cleanly without allowing
 * unrelated free-text to corrupt the form state.
 */
export function handleEnquiryStep(state, rawInput, action = null) {
  const normalized = normalizeForMatching(rawInput || '');

  // Handle explicit cancel/exit commands at any step
  if (
    action === 'enquiry_cancel' ||
    ['cancel', 'cancel enquiry', 'stop enquiry', 'abort'].includes(normalized)
  ) {
    return cancelEnquiryFlow(state);
  }

  // Handle back navigation inside enquiry
  if (action === 'enquiry_back' || normalized === 'back' || normalized === 'go back') {
    if (state.enquiry.editTargetField) {
      const reviewState = {
        ...state,
        enquiry: {
          ...state.enquiry,
          editTargetField: null,
          fieldIndex: ENQUIRY_STEP_ORDER.indexOf('review'),
        },
      };
      const prompt = getPromptForEnquiryField('review', reviewState);
      return {
        nextState: {
          ...reviewState,
          quickReplies: prompt.quickReplies,
          messages: [
            ...state.messages,
            createMessage('bot', prompt.text, { enquirySummary: prompt.enquirySummary }),
          ],
        },
      };
    }

    const prevIdx = Math.max(0, state.enquiry.fieldIndex - 1);
    const prevField = ENQUIRY_STEP_ORDER[prevIdx];
    const backState = {
      ...state,
      enquiry: { ...state.enquiry, fieldIndex: prevIdx },
    };
    const prompt = getPromptForEnquiryField(prevField, backState);
    return {
      nextState: {
        ...backState,
        quickReplies: prompt.quickReplies,
        messages: [...state.messages, createMessage('bot', prompt.text)],
      },
    };
  }

  // Handle direct field edit action (e.g., enquiry_edit:mobile)
  if (action && action.startsWith('enquiry_edit:')) {
    const fieldToEdit = action.split(':')[1];
    if (ENQUIRY_STEP_ORDER.includes(fieldToEdit) && fieldToEdit !== 'review') {
      const editState = {
        ...state,
        enquiry: {
          ...state.enquiry,
          editTargetField: fieldToEdit,
        },
      };
      const prompt = getPromptForEnquiryField(fieldToEdit, editState);
      return {
        nextState: {
          ...editState,
          quickReplies: prompt.quickReplies,
          messages: [
            ...state.messages,
            createMessage('bot', `Updating ${FIELD_LABELS[fieldToEdit]}.\n\n${prompt.text}`),
          ],
        },
      };
    }
  }

  // Determine active field
  const activeField =
    state.enquiry.editTargetField || ENQUIRY_STEP_ORDER[state.enquiry.fieldIndex] || 'review';

  // Review confirmation step
  if (activeField === 'review') {
    if (
      action === 'enquiry_confirm' ||
      ['confirm', 'submit', 'yes', 'confirm submit', 'ok'].some((w) =>
        containsWholePhrase(normalized, w)
      )
    ) {
      return {
        nextState: {
          ...state,
          enquiry: { ...state.enquiry, submitting: true },
          quickReplies: [],
        },
        requiresAsyncSubmit: true,
      };
    }

    // Check if user typed "edit <field>"
    if (normalized.includes('edit')) {
      const fieldMatch = ['name', 'mobile', 'phone', 'email', 'course', 'qualification', 'message'].find(
        (key) => containsWholePhrase(normalized, key)
      );
      if (fieldMatch) {
        const mapped =
          fieldMatch === 'name'
            ? 'fullName'
            : fieldMatch === 'phone'
              ? 'mobile'
              : fieldMatch;
        return handleEnquiryStep(state, '', `enquiry_edit:${mapped}`);
      }
    }

    const prompt = getPromptForEnquiryField('review', state);
    return {
      nextState: {
        ...state,
        quickReplies: prompt.quickReplies,
        messages: [
          ...state.messages,
          createMessage(
            'bot',
            'Your enquiry summary is ready. Tap "Confirm & Submit" to finish, choose an Edit button below to change any detail, or tap "Cancel Enquiry".',
            { enquirySummary: prompt.enquirySummary }
          ),
        ],
      },
    };
  }

  // Validate active field
  let validation;
  let extraCourseId = null;

  if (activeField === 'fullName') {
    validation = validateFullName(rawInput);
  } else if (activeField === 'mobile') {
    validation = validateIndianMobile(rawInput);
  } else if (activeField === 'email') {
    validation = validateEmail(rawInput);
  } else if (activeField === 'course') {
    validation = resolveCourseInput(rawInput);
    extraCourseId = validation.courseId || null;
  } else if (activeField === 'qualification') {
    validation = validateQualification(rawInput);
  } else if (activeField === 'message') {
    validation = validateOptionalMessage(rawInput);
  }

  if (!validation || !validation.valid) {
    const currentPrompt = getPromptForEnquiryField(activeField, state);
    return {
      nextState: {
        ...state,
        quickReplies: currentPrompt.quickReplies,
        messages: [
          ...state.messages,
          createMessage('bot', validation?.error || 'Please check your input and try again.'),
        ],
      },
    };
  }

  const updatedData = {
    ...state.enquiry.data,
    [activeField]: validation.value,
  };

  // If editing a single field from review, return straight back to review summary
  if (state.enquiry.editTargetField) {
    const updatedState = {
      ...state,
      selectedCourse: extraCourseId || state.selectedCourse,
      enquiry: {
        ...state.enquiry,
        editTargetField: null,
        fieldIndex: ENQUIRY_STEP_ORDER.indexOf('review'),
        data: updatedData,
      },
    };
    const prompt = getPromptForEnquiryField('review', updatedState);
    return {
      nextState: {
        ...updatedState,
        quickReplies: prompt.quickReplies,
        messages: [
          ...state.messages,
          createMessage(
            'bot',
            `${FIELD_LABELS[activeField]} updated! ${prompt.text}`,
            { enquirySummary: prompt.enquirySummary }
          ),
        ],
      },
    };
  }

  // Advance to next step
  const nextIndex = Math.min(ENQUIRY_STEP_ORDER.length - 1, state.enquiry.fieldIndex + 1);
  const nextField = ENQUIRY_STEP_ORDER[nextIndex];
  const advancedState = {
    ...state,
    selectedCourse: extraCourseId || state.selectedCourse,
    enquiry: {
      ...state.enquiry,
      fieldIndex: nextIndex,
      data: updatedData,
    },
  };

  const prompt = getPromptForEnquiryField(nextField, advancedState);
  return {
    nextState: {
      ...advancedState,
      quickReplies: prompt.quickReplies,
      messages: [
        ...state.messages,
        createMessage('bot', prompt.text, {
          enquirySummary: prompt.enquirySummary || null,
        }),
      ],
    },
  };
}

export function buildEnquiryResultState(state, serviceResult) {
  if (!serviceResult.ok) {
    const reviewPrompt = getPromptForEnquiryField('review', state);
    return {
      ...state,
      enquiry: {
        ...state.enquiry,
        submitting: false,
        submitted: false,
      },
      quickReplies: [
        { id: 'enq-retry', label: 'Retry Submit', action: 'enquiry_confirm' },
        ...reviewPrompt.quickReplies.slice(1),
      ],
      messages: [
        ...state.messages,
        createMessage(
          'bot',
          serviceResult.error ||
            'Could not complete submission right now. Your details are preserved—please retry or contact us directly.'
        ),
      ],
    };
  }

  const submittedData = { ...state.enquiry.data };
  const isLiveConfirmed = Boolean(serviceResult.confirmed);
  const text = isLiveConfirmed
    ? `Thank you, ${submittedData.fullName}! Your admission enquiry has been submitted successfully (Reference: ${serviceResult.referenceId}). Our academic counsellors will contact you on ${submittedData.mobile}.`
    : `Thank you, ${submittedData.fullName}! Your enquiry details passed validation (Preview Ref: ${serviceResult.referenceId}).\n\nNote: This frontend runs in development preview mode with no live enquiry server connected yet, so your details have not been sent to a backend. You can email these pre-filled details directly below or visit our Contact section.`;

  return {
    ...state,
    currentStep: CHAT_STEPS.WELCOME,
    currentIntent: 'enquiry_complete',
    enquiry: {
      active: false,
      fieldIndex: 0,
      editTargetField: null,
      submitting: false,
      submitted: isLiveConfirmed,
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
      ...state.messages,
      createMessage('bot', text, {
        externalLinks: isLiveConfirmed
          ? undefined
          : [
              { label: 'Send via Email Client', href: buildMailtoEnquiryUrl(submittedData) },
              { label: 'Open Contact Form Section', route: '#contact' },
            ],
      }),
    ],
  };
}
