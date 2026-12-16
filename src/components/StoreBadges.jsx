import React from 'react';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.addysrii.astrodatingapp';

export function GooglePlayLogo({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M3.61 1.814C3.26 2.044 3 2.444 3 3V21C3 21.556 3.26 21.956 3.61 22.186L3.706 22.278L13.793 12.19V11.81L3.706 1.722L3.61 1.814Z"
        fill="#4285F4"
      />
      <path
        d="M17.156 15.554L13.793 12.19V11.81L17.157 8.446L17.272 8.512L21.258 10.777C22.397 11.424 22.397 12.576 21.258 13.223L17.272 15.488L17.156 15.554Z"
        fill="#FBBC04"
      />
      <path
        d="M17.272 15.488L13.793 12L3.61 22.186C3.987 22.585 4.609 22.634 5.316 22.232L17.272 15.488Z"
        fill="#EA4335"
      />
      <path
        d="M17.272 8.512L5.316 1.768C4.609 1.366 3.987 1.415 3.61 1.814L13.793 12L17.272 8.512Z"
        fill="#34A853"
      />
    </svg>
  );
}

export function AndroidLogo({ size = 18, color = '#34A853' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-1.4-.63-2.94-.98-4.47-.98s-3.07.35-4.47.98L5.65 5.67c-.19-.29-.58-.38-.87-.2-.28.18-.37.54-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
    </svg>
  );
}

export function AppleLogo({ size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 1.04-2.85 0-.15-.01-.29-.04-.44-.99.04-2.18.66-2.88 1.48-.56.65-.99 1.69-.99 2.76 0 .15.02.29.04.41 1.09.08 2.22-.55 2.83-1.36z" />
    </svg>
  );
}

/**
 * Paired Store Badges:
 *  - Live on Android (Google Play + Android indicator, links to Play Store)
 *  - Coming Soon on App Store (Apple logo, triggers optional onIosClick to scroll to iOS waitlist)
 */
export function StoreBadges({ onIosClick, surface = 'glass', className = '' }) {
  const isDarkBand = surface === 'dark';

  return (
    <div className={`ar-store-badges-row ${isDarkBand ? 'is-dark-band' : ''} ${className}`.trim()}>
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="ar-store-card is-play"
        aria-label="We are live on Android — Get Aura on Google Play"
      >
        <GooglePlayLogo size={26} />
        <span className="ar-store-card-text">
          <span className="ar-store-card-kicker">
            <span className="ar-store-live-dot" aria-hidden="true" />
            <span>Live on Android</span>
          </span>
          <span className="ar-store-card-name">Google Play</span>
        </span>
      </a>

      <button
        type="button"
        onClick={onIosClick}
        className="ar-store-card is-apple"
        aria-label="Coming soon on Apple App Store — Join iOS waitlist"
      >
        <AppleLogo size={25} color="currentColor" />
        <span className="ar-store-card-text">
          <span className="ar-store-card-kicker is-muted">Coming Soon on</span>
          <span className="ar-store-card-name">App Store</span>
        </span>
      </button>
    </div>
  );
}
