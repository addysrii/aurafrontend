import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function MemberAccessModal({ isOpen, onClose, onGoToWaitlist }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ar-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="ar-modal-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ar-login-modal-title"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid var(--ar-rule)',
                background: 'transparent',
                color: 'var(--ar-ink)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>

            <p className="ar-kicker" style={{ marginBottom: '10px' }}>
              Member Access
            </p>

            <h3
              id="ar-login-modal-title"
              style={{
                fontFamily: 'var(--ar-font-serif)',
                fontSize: '1.85rem',
                fontWeight: 400,
                lineHeight: 1.15,
                color: 'var(--ar-ink)',
                margin: '0 0 12px',
              }}
            >
              Launching soon on iOS &amp; Android
            </h3>

            <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--ar-taupe)', margin: '0 0 24px' }}>
              Aura is not yet live on the App Store or Google Play. Join our early-access waitlist to be notified first when member sign-in opens.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                className="ar-btn ar-btn-dark"
                style={{ width: '100%' }}
                onClick={() => {
                  onClose();
                  onGoToWaitlist();
                }}
              >
                <span>Join Early Access Waitlist</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
