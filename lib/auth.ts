import { z } from 'zod'

export const ALLOWED_DOMAINS = ['charlotte.edu', 'uncc.edu']

// ---------------------------------------------------------------------------
// Validation schemas
// ---------------------------------------------------------------------------

export const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address')
  .refine(
    (email) => {
      const domain = email.split('@')[1]?.toLowerCase()
      return domain ? ALLOWED_DOMAINS.includes(domain) : false
    },
    {
      message: 'Use your UNC Charlotte email (@charlotte.edu or @uncc.edu)',
    }
  )

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password is too long')

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export const normalizeEmail = (email: string) => email.trim().toLowerCase()

export const isAllowedDomain = (email: string) => {
  const domain = email.split('@')[1]?.toLowerCase()
  return Boolean(domain && ALLOWED_DOMAINS.includes(domain))
}

// ---------------------------------------------------------------------------
// Error parsing
// ---------------------------------------------------------------------------

export function parseAuthError(err: any): string {
  if (!err) return 'Something went wrong. Please try again.'
  if (err?.message) {
    const m = err.message
    if (m.includes('rate limit') || m.includes('too many')) {
      return 'Too many attempts. Please wait a moment and try again.'
    }
    if (m.includes('invalid') || m.includes('incorrect'))
      return 'Invalid email or password. Please try again.'
    if (m.includes('network') || m.includes('fetch'))
      return 'Network error. Please check your connection and try again.'
    if (m.includes('email') && m.includes('confirm'))
      return 'Please confirm your email address before logging in.'
    return m
  }
  if (typeof err === 'string') return err
  return 'Something went wrong. Please try again.'
}