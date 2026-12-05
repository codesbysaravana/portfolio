import { ImageResponse } from 'next/og';

export const alt = 'Saravana Priyan C, backend and automation developer in Chennai';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0b0b0b',
          color: '#f5f5f5',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#d4a62a', letterSpacing: 4 }}>
          PORTFOLIO / CHENNAI, INDIA
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>
            Saravana Priyan C
          </div>
          <div style={{ display: 'flex', fontSize: 44, color: '#a3a3a3', marginTop: 24 }}>
            Backend &amp; automation developer
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: '#d4d4d4', marginTop: 28 }}>
            WhatsApp automation, billing dashboards and backend systems for small businesses.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#a3a3a3' }}>
          saravanapriyanc.vercel.app
        </div>
      </div>
    ),
    size,
  );
}
