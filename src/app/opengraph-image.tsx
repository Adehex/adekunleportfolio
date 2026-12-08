import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Adekunle Akinyosoye | Mechanical Engineering, Software Engineering and Graphic Design';

export default function SocialImage() {
  return new ImageResponse(<div style={{ display: 'flex', position: 'relative', width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#101114', color: '#f5f5f5', border: '24px solid #181a1f' }}>
    <div style={{ display: 'flex', alignItems: 'center', color: '#7fa7ff', fontSize: 23, marginBottom: 28, letterSpacing: 3 }}>
      <div style={{ display: 'flex', border: '2px solid #7fa7ff', width: 14, height: 14, marginRight: 14 }} /> ENGINEERING / SOFTWARE / DESIGN
    </div>
    <div style={{ display: 'flex', fontSize: 72, fontWeight: 700 }}>Adekunle Akinyosoye</div>
    <div style={{ display: 'flex', fontSize: 32, color: '#a1a7b1', marginTop: 20 }}>One Mind. Three Disciplines. Endless Possibilities.</div>
    <div style={{ display: 'flex', position: 'absolute', bottom: 42, left: 80, color: '#7fa7ff', fontSize: 21 }}>Lagos, Nigeria</div>
  </div>, size);
}
