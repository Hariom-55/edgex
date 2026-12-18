import assert from 'node:assert/strict';
import test from 'node:test';
import { createInitialConversationState } from '../src/chatbot/engine/conversationManager.js';
import { buildEnquiryResultState } from '../src/chatbot/engine/flowController.js';
import { matchIntent } from '../src/chatbot/engine/intentMatcher.js';
import { processUserTurn } from '../src/chatbot/engine/responseEngine.js';
import { setEnquiryAdapter, submitAdmissionEnquiry } from '../src/chatbot/services/enquiryService.js';

function lastBotMessage(state) {
  const bots = state.messages.filter((m) => m.sender === 'bot');
  return bots[bots.length - 1];
}

test('Greeting tests handle variations without false partial-word triggers', () => {
  for (const phrase of ['Hi', 'Hello', 'Hey', 'Good morning']) {
    const match = matchIntent(phrase);
    assert.equal(match.primaryIntent, 'greeting', `Expected greeting for "${phrase}"`);
  }

  // "this" contains "hi" and "academy" contains "ca" — must NOT falsely match
  const falseCheck = matchIntent('xyzzy this random note');
  assert.notEqual(falseCheck.primaryIntent, 'greeting');
  assert.equal(falseCheck.courses.length, 0);
});

test('Course explorer & specific course details use verified EdgeX data without inventing fees', () => {
  let state = createInitialConversationState();

  ({ nextState: state } = processUserTurn(state, 'Show available courses'));
  const explorerBot = lastBotMessage(state);
  assert.equal(explorerBot.courseCards.length, 4);

  ({ nextState: state } = processUserTurn(state, 'Tell me about CFA'));
  assert.equal(state.selectedCourse, 'cfa');
  const cfaBot = lastBotMessage(state);
  assert.match(cfaBot.text, /Chartered Financial Analyst/);

  ({ nextState: state } = processUserTurn(state, 'What is the eligibility?'));
  assert.equal(state.selectedCourse, 'cfa');
  assert.match(lastBotMessage(state).text, /23 months of graduation/);

  ({ nextState: state } = processUserTurn(state, 'What are the fees?'));
  assert.match(lastBotMessage(state).text, /not publicly listed online/i);

  ({ nextState: state } = processUserTurn(state, 'What is the duration?'));
  assert.match(lastBotMessage(state).text, /300 hours/i);
});

test('Context tests: persist course across follow-ups, switch courses, and return to main menu', () => {
  let state = createInitialConversationState();

  ({ nextState: state } = processUserTurn(state, 'CA', { label: 'CA', action: 'select_course:ca' }));
  assert.equal(state.selectedCourse, 'ca');

  // Ask fees without naming CA again
  ({ nextState: state } = processUserTurn(state, 'What are the fees?'));
  assert.match(lastBotMessage(state).text, /Chartered Accountancy \(CA\)[\s\S]*Fees Information:/);

  // Ask eligibility without naming CA again
  ({ nextState: state } = processUserTurn(state, 'Eligibility?'));
  assert.match(lastBotMessage(state).text, /CA Foundation requires/);

  // Change course to ACCA
  ({ nextState: state } = processUserTurn(state, 'Tell me about ACCA'));
  assert.equal(state.selectedCourse, 'acca');
  assert.match(lastBotMessage(state).text, /ACCA/);

  // Return to main menu clears selectedCourse
  ({ nextState: state } = processUserTurn(state, 'Main Menu', {
    label: 'Main Menu',
    action: 'main_menu',
  }));
  assert.equal(state.selectedCourse, null);
});

test('Admission workflow validates mobile/email, supports edit/cancel, and respects service result', async () => {
  let state = createInitialConversationState();

  ({ nextState: state } = processUserTurn(state, 'I want admission'));
  assert.equal(state.enquiry.active, true);
  assert.equal(state.enquiry.fieldIndex, 0);

  // Full name
  ({ nextState: state } = processUserTurn(state, 'Rahul Sharma'));
  assert.equal(state.enquiry.data.fullName, 'Rahul Sharma');
  assert.equal(state.enquiry.fieldIndex, 1);

  // Invalid Indian mobile -> must stay at fieldIndex 1 without corrupting data
  ({ nextState: state } = processUserTurn(state, '12345'));
  assert.equal(state.enquiry.fieldIndex, 1);
  assert.match(lastBotMessage(state).text, /valid 10-digit Indian mobile/i);

  // Valid Indian mobile
  ({ nextState: state } = processUserTurn(state, '9820088974'));
  assert.equal(state.enquiry.data.mobile, '+91 98200 88974');
  assert.equal(state.enquiry.fieldIndex, 2);

  // Invalid email -> stay at fieldIndex 2
  ({ nextState: state } = processUserTurn(state, 'rahul-invalid'));
  assert.equal(state.enquiry.fieldIndex, 2);
  assert.match(lastBotMessage(state).text, /valid email/i);

  // Valid email
  ({ nextState: state } = processUserTurn(state, 'rahul.sharma@example.com'));
  assert.equal(state.enquiry.fieldIndex, 3);

  // Course
  ({ nextState: state } = processUserTurn(state, 'CA'));
  assert.equal(state.enquiry.data.course, 'Chartered Accountancy (CA)');
  assert.equal(state.enquiry.fieldIndex, 4);

  // Qualification
  ({ nextState: state } = processUserTurn(state, '12th Commerce'));
  assert.equal(state.enquiry.fieldIndex, 5);

  // Skip optional message -> moves to review
  ({ nextState: state } = processUserTurn(state, 'skip'));
  assert.equal(state.enquiry.fieldIndex, 6);
  assert.ok(lastBotMessage(state).enquirySummary);

  // Edit mobile from review
  ({ nextState: state } = processUserTurn(state, 'Edit Mobile', {
    label: 'Edit Mobile',
    action: 'enquiry_edit:mobile',
  }));
  assert.equal(state.enquiry.editTargetField, 'mobile');

  ({ nextState: state } = processUserTurn(state, '+91 85910 21923'));
  assert.equal(state.enquiry.editTargetField, null);
  assert.equal(state.enquiry.data.mobile, '+91 85910 21923');
  assert.equal(lastBotMessage(state).enquirySummary.mobile, '+91 85910 21923');

  // Confirm triggers async submit
  const confirmTurn = processUserTurn(state, 'Confirm & Submit', {
    label: 'Confirm & Submit',
    action: 'enquiry_confirm',
  });
  assert.equal(confirmTurn.requiresAsyncSubmit, true);

  // Test failed backend keeps data & lets user retry
  setEnquiryAdapter(async () => ({ ok: false, confirmed: false, error: 'Network unavailable' }));
  const failedResult = await submitAdmissionEnquiry(confirmTurn.nextState.enquiry.data);
  const failedState = buildEnquiryResultState(confirmTurn.nextState, failedResult);
  assert.equal(failedState.enquiry.active, true);
  assert.equal(failedState.enquiry.submitted, false);
  assert.match(lastBotMessage(failedState).text, /Network unavailable/);

  // Test confirmed backend submission marks enquiry completed
  setEnquiryAdapter(async () => ({
    ok: true,
    confirmed: true,
    mode: 'api',
    referenceId: 'EDX-TEST-001',
  }));
  const okResult = await submitAdmissionEnquiry(confirmTurn.nextState.enquiry.data);
  const okState = buildEnquiryResultState(confirmTurn.nextState, okResult);
  assert.equal(okState.enquiry.active, false);
  assert.equal(okState.enquiry.submitted, true);
  assert.match(lastBotMessage(okState).text, /EDX-TEST-001/);

  // Reset adapter and verify cancel clears flow cleanly
  setEnquiryAdapter(null);
  let cancelState = createInitialConversationState();
  ({ nextState: cancelState } = processUserTurn(cancelState, 'I want admission'));
  ({ nextState: cancelState } = processUserTurn(cancelState, 'Cancel Enquiry', {
    label: 'Cancel Enquiry',
    action: 'enquiry_cancel',
  }));
  assert.equal(cancelState.enquiry.active, false);
});

test('Fallback, misspelled courses, finance recommendation, ambiguity & multi-intent queries', () => {
  let state = createInitialConversationState();

  // Misspelled course name
  ({ nextState: state } = processUserTurn(state, 'Tell me about cffa'));
  assert.equal(state.selectedCourse, 'cfa');

  // Finance intent recommends finance programmes when no course selected
  state = createInitialConversationState();
  ({ nextState: state } = processUserTurn(state, 'I want to study finance'));
  assert.match(lastBotMessage(state).text, /Chartered Financial Analyst \(CFA\)/);

  // Ambiguous fee question without active course asks for clarification + lists courses
  state = createInitialConversationState();
  ({ nextState: state } = processUserTurn(state, 'What are the fees?'));
  assert.match(lastBotMessage(state).text, /Which specific course/i);

  // Multiple intents in a single message
  ({ nextState: state } = processUserTurn(state, 'Tell me CA eligibility and duration'));
  assert.equal(state.selectedCourse, 'ca');
  const multiText = lastBotMessage(state).text;
  assert.match(multiText, /Eligibility:/);
  assert.match(multiText, /Duration:/);

  // Random unrecognised text preserves context & offers quick actions
  ({ nextState: state } = processUserTurn(state, 'blargle flump xyz'));
  assert.equal(state.selectedCourse, 'ca');
  assert.ok(state.quickReplies.length > 0);
});
