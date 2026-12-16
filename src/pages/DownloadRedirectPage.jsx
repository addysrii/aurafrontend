import React, { useEffect } from 'react';
import { GooglePlayLogo, PLAY_STORE_URL } from '../components/StoreBadges';

export default function DownloadRedirectPage() {
  useEffect(() => {
    window.location.replace(PLAY_STORE_URL);
  }, []);

  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: '#FAF6F0',
        color: '#141210',
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        textAlign: 'center',
      }}
    >
      <img
        src="/aura/aura-dating-logo-dark.webp"
        alt="Aura Dating"
        style={{ height: '40px', width: 'auto', marginBottom: '20px' }}
      />
      <h1
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: '1.75rem',
          fontWeight: 500,
          margin: '0 0 8px',
        }}
      >
        Opening Aura on Google Play…
      </h1>
      <p style={{ fontSize: '0.92rem', color: '#6E655D', margin: '0 0 24px' }}>
        If you are not redirected automatically, tap below to download the app.
      </p>
      <a
        href={PLAY_STORE_URL}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 22px',
          borderRadius: '9999px',
          background: '#171412',
          color: '#FCFBF8',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: 600,
        }}
      >
        <GooglePlayLogo size={18} />
        <span>Download on Google Play</span>
      </a>
    </div>
  );
}
