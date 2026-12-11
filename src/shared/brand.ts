/**
 * Enterprise white-label brand constants — single source of truth.
 *
 * Replace the [PLACEHOLDER] values below with your company's details before
 * shipping. Any URL wrapped in square brackets is treated as unconfigured:
 * UI elements and menu items that depend on them hide themselves at runtime
 * (see isPlaceholderUrl), so a partially configured build never shows dead
 * links to end users.
 */
export const BRAND_NAME = 'Chatbox Enterprise'
export const BRAND_NAME_ZH = 'Chatbox 企业版'

export const COMPANY_NAME = '[COMPANY_NAME]'
export const SUPPORT_URL = '[SUPPORT_URL]'
export const PRIVACY_URL = '[PRIVACY_URL]'
export const TERMS_URL = '[TERMS_URL]'
export const INTERNAL_RELEASES_URL = '[INTERNAL_RELEASES_URL]'

/** True when a URL/brand value is still an unfilled [PLACEHOLDER]. */
export function isPlaceholderUrl(value: string | undefined | null): boolean {
  if (!value) return true
  return value.startsWith('[') && value.endsWith(']')
}
