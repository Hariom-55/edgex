import { QUICK_CONTACT } from '../../data/siteContent.js';

/**
 * Optional REST / CRM / Webhook endpoint configured via Vite environment variables:
 *   VITE_ENQUIRY_ENDPOINT=https://your-api.example.com/api/enquiries
 * Never place private API secrets in frontend environment variables.
 */
let customAdapter = null;

/**
 * Replace the default submission handler (e.g. REST API, EmailJS, CRM or tests).
 */
export function setEnquiryAdapter(adapterFn) {
  customAdapter = typeof adapterFn === 'function' ? adapterFn : null;
}

export function getEnquiryMode() {
  if (customAdapter) return 'custom';
  const endpoint =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_ENQUIRY_ENDPOINT
      : '';
  return endpoint ? 'api' : 'mock';
}

function generateReferenceId() {
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  const timePart = Date.now().toString().slice(-4);
  return `EDX-${timePart}-${randomPart}`;
}

/**
 * Builds a pre-filled mailto link as a direct handoff option.
 */
export function buildMailtoEnquiryUrl(enquiry) {
  const subject = encodeURIComponent(`Admission Enquiry – ${enquiry.course || 'EdgeX Course'}`);
  const body = encodeURIComponent(
    [
      `Full Name: ${enquiry.fullName}`,
      `Mobile: ${enquiry.mobile}`,
      `Email: ${enquiry.email}`,
      `Course of Interest: ${enquiry.course}`,
      `Qualification: ${enquiry.qualification}`,
      `Message: ${enquiry.message || 'None'}`,
    ].join('\n')
  );
  return `mailto:${QUICK_CONTACT.email}?subject=${subject}&body=${body}`;
}

/**
 * Submits a validated admission enquiry.
 * - Live API mode: dispatches POST JSON to VITE_ENQUIRY_ENDPOINT and checks HTTP status.
 * - Development mock mode: performs validated simulation without claiming live server delivery.
 */
export async function submitAdmissionEnquiry(enquiry) {
  const payload = {
    source: 'edgex-chatbot',
    fullName: enquiry.fullName,
    mobile: enquiry.mobile,
    email: enquiry.email,
    course: enquiry.course,
    qualification: enquiry.qualification,
    message: enquiry.message || 'None provided',
    submittedAt: new Date().toISOString(),
  };

  if (customAdapter) {
    return customAdapter(payload);
  }

  const endpoint =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_ENQUIRY_ENDPOINT
      : '';

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          confirmed: false,
          mode: 'api',
          error: `The admission server responded with status ${response.status}. Please try again or reach us directly on ${QUICK_CONTACT.phones}.`,
        };
      }

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      return {
        ok: true,
        confirmed: true,
        mode: 'api',
        referenceId: data.referenceId || data.id || generateReferenceId(),
        payload,
      };
    } catch {
      return {
        ok: false,
        confirmed: false,
        mode: 'api',
        error: `Unable to reach the admission server right now. Please check your connection or contact ${QUICK_CONTACT.phones}.`,
      };
    }
  }

  // Development mock fallback (transparent preview mode; never claims real server delivery)
  await new Promise((resolve) => {
    setTimeout(resolve, 450);
  });

  return {
    ok: true,
    confirmed: false,
    mode: 'mock',
    referenceId: generateReferenceId(),
    payload,
  };
}
