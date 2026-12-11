import { ImageResponse } from 'next/og'

export const alt = 'GuaruToxi: exame toxicológico em Guarulhos para CNH, CLT e concursos'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Halftone strand rendered as rows of dots, echoing the site's hero.
function dots() {
  const out: { x: number; y: number; r: number }[] = []
  for (let row = 0; row < 32; row++) {
    for (let col = 0; col < 18; col++) {
      const y = row * 20 + 10
      const x = col * 20 + 10
      const center = 180 + Math.sin(y / 70) * 60
      const d = Math.abs(x - center)
      if (d < 70) out.push({ x, y, r: Math.max(1.5, 8 * (1 - d / 70)) })
    }
  }
  return out
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#edf0eb', color: '#14261f', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 0 64px 72px', width: 820 }}>
          <div style={{ fontSize: 36, fontWeight: 700 }}>GuaruToxi</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Exame toxicológico em Guarulhos</div>
            <div style={{ fontSize: 34, marginTop: 24, color: '#4c5a53' }}>CNH C, D e E a partir de R$ 189,90. CLT e concursos.</div>
          </div>
          <div style={{ fontSize: 26, color: '#24503f' }}>Avenida Santos Dumont, 246A, Cumbica</div>
        </div>
        <svg width="360" height="630" viewBox="0 0 360 630">
          {dots().map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#24503f" />
          ))}
        </svg>
      </div>
    ),
    size,
  )
}
