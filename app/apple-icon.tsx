import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#24503f' }}>
        <svg width="110" height="140" viewBox="0 0 24 32" fill="none" strokeWidth="2.4" strokeLinecap="round">
          <path d="M8 2c7 5-6 9 1 14s-5 9 2 14" stroke="#f0c33c" />
          <path d="M15 2c-5 5 6 9-1 14s4 9-2 14" stroke="#edf0eb" strokeOpacity="0.7" />
        </svg>
      </div>
    ),
    size,
  )
}
