export function validateFullName(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed || trimmed.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (trimmed.length > 80) {
    return { valid: false, error: 'Please keep your name under 80 characters.' };
  }
  if (!/[a-zA-Z]/.test(trimmed) || !/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid name using letters only (for example: Rahul Sharma).',
    };
  }
  return { valid: true, value: trimmed.replace(/\s+/g, ' ') };
}

/**
 * Validates Indian 10-digit mobile numbers (+91 / 91 / 0 prefix optional; starts with 6-9).
 */
export function validateIndianMobile(value = '') {
  const raw = String(value).trim();
  if (!raw) {
    return { valid: false, error: 'Please enter your 10-digit mobile number.' };
  }

  const compact = raw.replace(/[\s()-]/g, '');
  let digits = compact;

  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      error:
        'Please enter a valid 10-digit Indian mobile number starting with 6–9 (e.g. 9820088974 or +91 98200 88974).',
    };
  }

  return { valid: true, value: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`, rawDigits: digits };
}

export function validateEmail(value = '') {
  const trimmed = String(value).trim().toLowerCase();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid email address (for example: rahul.sharma@example.com).',
    };
  }
  return { valid: true, value: trimmed };
}

export function validateQualification(value = '') {
  const trimmed = String(value).trim();
  if (!trimmed || trimmed.length < 2) {
    return {
      valid: false,
      error:
        'Please share your current educational qualification (e.g., 10th Completed, 12th Commerce, B.Com Student, Graduate).',
    };
  }
  if (trimmed.length > 100) {
    return { valid: false, error: 'Please keep the qualification under 100 characters.' };
  }
  return { valid: true, value: trimmed };
}

export function validateOptionalMessage(value = '') {
  const trimmed = String(value).trim();
  const normalized = trimmed.toLowerCase();
  if (!trimmed || ['skip', 'none', 'no', 'na', 'n/a', '-'].includes(normalized)) {
    return { valid: true, value: 'None provided' };
  }
  if (trimmed.length > 500) {
    return { valid: false, error: 'Please keep your message under 500 characters.' };
  }
  return { valid: true, value: trimmed };
}
