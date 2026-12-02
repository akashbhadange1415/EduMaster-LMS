/**
 * Centralized social media profile configuration for EduMaster.
 *
 * Replace each placeholder `url` string (`''`) with the official EduMaster
 * profile URL (must start with `https://` or `http://`) when ready.
 * Example: 'https://www.instagram.com/edumaster_official'
 *
 * Until a valid URL is provided, footer social buttons stay safely in
 * placeholder mode instead of linking to fake or external URLs.
 */
export const socialLinks = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: '', // PLACEHOLDER: Replace with actual EduMaster Instagram profile URL
    placeholderNotice:
      'EduMaster Instagram profile URL is not set yet. Add it in src/data/socialLinks.js.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: '', // PLACEHOLDER: Replace with actual EduMaster Facebook page URL
    placeholderNotice:
      'EduMaster Facebook page URL is not set yet. Add it in src/data/socialLinks.js.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: '', // PLACEHOLDER: Replace with actual EduMaster LinkedIn page URL
    placeholderNotice:
      'EduMaster LinkedIn page URL is not set yet. Add it in src/data/socialLinks.js.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: '', // PLACEHOLDER: Replace with actual EduMaster YouTube channel URL
    placeholderNotice:
      'EduMaster YouTube channel URL is not set yet. Add it in src/data/socialLinks.js.',
  },
];

/**
 * Returns true only when a real http/https social profile URL is configured.
 */
export function isConfiguredSocialUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}
