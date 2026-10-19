import React, { useRef, useState } from 'react';
import { Heart, Pause, Play } from 'lucide-react';

export default function DelmontRealConnections({ onJoinClick }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };
  return (
    <section className="delmont-section" id="connections" style={{ background: 'var(--delmont-bg-elevated)' }}>
      <div className="delmont-split">
        {/* Left Column: Real Connections Copy */}
        <div className="delmont-split-info">
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Real Connections</span>
          </div>

          <h2 className="delmont-title">
            Meet people who <em>match your energy</em>.
          </h2>

          <div className="delmont-text">
            <p>
              Your Aura is unique. Your personality is unique. And the way you connect with someone is unique.
            </p>
            <p>
              Aura helps you discover people based not only on who they are, but also on how your energies may align.
            </p>
            <div style={{
              borderLeft: '2px solid var(--delmont-gold)',
              paddingLeft: '20px',
              margin: '28px 0',
              fontStyle: 'italic',
              color: 'var(--delmont-cream)',
              fontSize: '1.15rem'
            }}>
              Your next connection might be closer to the stars than you think.
            </div>
          </div>

          {/* Dating with intention sub-block */}
          <div style={{ 
            marginTop: '36px', 
            paddingTop: '32px', 
            borderTop: '1px solid var(--delmont-border-subtle)' 
          }}>
            <h3 style={{ 
              fontFamily: 'var(--delmont-font-serif)', 
              fontSize: '1.8rem', 
              color: 'var(--delmont-cream)', 
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <Heart size={22} color="var(--delmont-gold)" /> Dating with intention.
            </h3>
            <p className="delmont-text">
              We believe dating shouldn't be about collecting matches. It should be about finding the right people to connect with.
            </p>
            <p className="delmont-text">
              Aura is built around the idea that compatibility can be explored from more than one perspective — your interests, your personality, your values, and even the stars.
            </p>
            <p style={{ color: 'var(--delmont-cream)', fontWeight: 500 }}>
              Because finding someone is easy. Finding someone who truly connects with you is what matters.
            </p>
          </div>
        </div>

        {/* Right Column: High-definition Cinematic Romance Video */}
        <div className="delmont-video-card">
          <video 
            ref={videoRef}
            src="/aura/hero-video-park.mp4" 
            poster="/aura/hero-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            className="delmont-video-element"
            aria-label="Aura couple romantic connection in a sunlit park"
          />
          <div className="delmont-video-badge">
            <span className="delmont-hero-pill-dot" style={{ background: '#22c55e' }} />
            <span>Connection in Motion</span>
          </div>

          <button 
            type="button" 
            className="delmont-video-control-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
          </button>

          <div className="delmont-video-caption">
            <span>“Finding someone who truly connects with you is what matters.”</span>
          </div>
        </div>
      </div>
    </section>
  );
}
