const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /^\d{10}$/;
const REMEMBERED_EMAIL_KEY = 'edumaster_remembered_email';

/**
 * Validates a full name and returns an error message or empty string.
 */
export function validateFullName(fullName) {
  const trimmed = (fullName || '').trim();
  if (!trimmed) {
    return 'Full name is required.';
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters.';
  }
  return '';
}

/**
 * Validates an email address and returns an error message or empty string.
 */
export function validateEmail(email) {
  const trimmed = (email || '').trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/**
 * Validates a 10-digit phone number (ignoring spaces, dashes, or parentheses).
 */
export function validatePhoneNumber(phone) {
  const digitsOnly = (phone || '').replace(/[\s()-]/g, '');
  if (!digitsOnly) {
    return 'Phone number is required.';
  }
  if (!PHONE_DIGITS_REGEX.test(digitsOnly)) {
    return 'Phone number must contain exactly 10 digits.';
  }
  return '';
}

/**
 * Validates password strength (8+ chars, uppercase, lowercase, and a number).
 */
export function validatePasswordStrength(password) {
  if (!password) {
    return 'Password is required.';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!/\d/.test(password)) {
    return 'Password must include at least one number.';
  }
  return '';
}

/**
 * Reads the remembered login email from LocalStorage if present.
 */
export function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}
