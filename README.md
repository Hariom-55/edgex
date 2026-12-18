# EdgeX Learning Website & Rule-Based Chatbot

A Vite + React application for **EdgeX Learning** (Mumbai's coaching institute for 11th–12th Commerce, CA, CFA, and ACCA), featuring a modular, rule-based conversational assistant for course discovery, contextual Q&A, FAQs, and guided admission enquiries.

## Development Commands

```bash
npm install
npm run dev      # Start local Vite development server
npm run lint     # Run oxlint across source files
npm run build    # Type-check (tsc -b) and build production bundle into dist/
node --test      # Run rule-based chatbot engine & workflow tests
```

## Rule-Based Chatbot Architecture

The chatbot operates deterministically on the client without LLM APIs or paid external AI services:

- **UI Components (`src/components/chatbot/`)**: Floating bottom-right launcher (`Chatbot.jsx`), responsive desktop/mobile chat window (`ChatWindow.jsx`, `ChatHeader.jsx`), scrolling message feed (`MessageList.jsx`, `MessageBubble.jsx`), quick replies (`QuickReplies.jsx`), typing indicator (`TypingIndicator.jsx`), and controlled input (`ChatInput.jsx`).
- **Centralised Data (`src/chatbot/data/`)**:
  - `courses.js`: Course catalogue sourced from verified EdgeX website pages (`11th & 12th Commerce`, `CA`, `CFA`, `ACCA`), including levels, documented eligibility, duration, learning format, and transparent fee availability notes.
  - `faqs.js`: Categorised FAQs covering courses, eligibility, fees, duration, admission process, learning format, facilities, and centre details.
  - `intents.js` & `responses.js`: Phrase/keyword definitions, welcome copy, quick action presets, and formatted contact/centre responses.
- **Engine & State (`src/chatbot/engine/`)**:
  - `intentMatcher.js`: Tokenized, boundary-aware intent and entity recognizer supporting spelling recovery, domain suggestions (e.g., `"I want to study finance"`), ambiguity clarification, and multi-intent messages.
  - `conversationManager.js`: Manages `currentIntent`, `selectedCourse`, `selectedLevel`, `currentStep`, `previousStates` (for Back navigation), `enquiry`, and `messages`.
  - `flowController.js`: Guided 6-step admission enquiry workflow (`fullName`, Indian `mobile`, `email`, `course`, `qualification`, optional `message`) with per-step validation, field editing, review summary, and cancel recovery.
  - `responseEngine.js`: Coordinates context-aware responses and quick actions.
- **Utilities & Hook (`src/chatbot/utils/`, `src/chatbot/hooks/`)**: Text normalization (`normalizeText.js`), input validators (`validators.js`), and React hook (`useChatbot.js`).

## Connecting a Production Enquiry Backend

`src/chatbot/services/enquiryService.js` handles admission submissions via `submitAdmissionEnquiry(enquiry)`:

1. **Preview / Mock Mode (Default)**: When `VITE_ENQUIRY_ENDPOINT` is unset, `submitAdmissionEnquiry` validates payloads and simulates an async submission while clearly informing visitors that no live backend is connected yet (offering pre-filled `mailto:` and `#contact` fallback links).
2. **REST / CRM / Webhook Integration**:
   Set the endpoint in your deployment environment (for example `.env.local` or Vercel Environment Variables):
   ```env
   VITE_ENQUIRY_ENDPOINT=https://your-backend.example.com/api/enquiries
   ```
   The service dispatches an HTTP `POST` with `Content-Type: application/json` containing `{ source, fullName, mobile, email, course, qualification, message, submittedAt }` and only displays a confirmed submission state when the server returns HTTP `2xx`.
3. **Custom Adapter (EmailJS / WhatsApp / CRM SDK)**: Call `setEnquiryAdapter(async (payload) => ({ ok: true, confirmed: true, mode: 'custom', referenceId }))` from `src/chatbot/services/enquiryService.js` at app initialization. Never store private API secrets in frontend environment variables (`VITE_*`).
