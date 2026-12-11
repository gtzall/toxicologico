// Small hand-drawn icon set. Stroke icons on a 24px grid, 1.75 stroke.
type P = { className?: string }

export function ChatIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4.5 18.8 5.6 15A7.6 7.6 0 1 1 9 18.3l-4.5.5Z" />
      <path d="M9.2 9.6c.3 1.9 1.6 3.4 3.6 4.3l1.3-1 1.6.8" />
    </svg>
  )
}

export function StrandMark({ className }: P) {
  return (
    <svg viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M8 2c7 5-6 9 1 14s-5 9 2 14" />
      <path d="M15 2c-5 5 6 9-1 14s4 9-2 14" opacity=".55" />
    </svg>
  )
}

export function PinIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

export function PhoneIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6.6 3.8 9 4.4l1 4-2 1.3a11 11 0 0 0 6.3 6.3l1.3-2 4 1 .6 2.4c-.3 1.5-1.6 2.6-3.2 2.4A15.5 15.5 0 0 1 4.2 7c-.2-1.6.9-2.9 2.4-3.2Z" />
    </svg>
  )
}

export function MailIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}
