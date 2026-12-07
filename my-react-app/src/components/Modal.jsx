import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, section }) => {
  if (!isOpen || !section) return null;

  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.72)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          color: '#1a1a1a',
          padding: '2rem',
          borderRadius: '10px',
          maxWidth: '520px',
          width: '100%',
          borderTop: '5px solid #003366'
        }}
      >
        <h2 style={{ color: '#003366', marginBottom: '0.75rem' }}>
          {section.number}. {section.title}
        </h2>
        <p style={{ lineHeight: '1.6', marginBottom: '1rem' }}>{section.summary}</p>

        {section.highlights && (
          <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem', lineHeight: '1.5' }}>
            {section.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {section.isGallery && section.galleryImages && (
          <div className="gallery-mini-grid" style={{ marginBottom: '1rem' }}>
            {section.galleryImages.map((img, idx) => (
              <div key={idx}>
                <img src={img.url} alt={img.caption} style={{ height: '110px' }} />
                <small style={{ display: 'block', textAlign: 'center', marginTop: '2px' }}>{img.caption}</small>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={onClose}
          style={{
            padding: '0.5rem 1.2rem',
            backgroundColor: '#003366',
            color: '#f2a900',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Close
        </button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};

export default Modal;
