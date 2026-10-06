import React from 'react';

export default function CartDrawer({ isOpen, onClose, onOpenContact }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ justifyContent: 'flex-end', padding: 0 }}
      onClick={onClose}
    >
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <h3 style={{ marginBottom: 30, color: 'var(--color-text-main)' }}>
          Your Cart
        </h3>
        <p style={{ marginBottom: 30, color: 'var(--color-terracotta)' }}>
          Your cart is currently empty.
        </p>

        <button
          className="btn-outline"
          onClick={() => {
            onClose();
            onOpenContact();
          }}
        >
          Inquire About Services
        </button>
      </div>
    </div>
  );
}
