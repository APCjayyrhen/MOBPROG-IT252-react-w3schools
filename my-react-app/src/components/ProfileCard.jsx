import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ProfileCard = ({ number, title, summary, highlights, isGallery, galleryImages, onSelect }) => {
  const { state } = useContext(ThemeContext);

  const cardStyle = {
    backgroundColor: state.darkMode ? '#1e1e26' : '#efefef',
    color: state.darkMode ? '#f1f1f1' : '#1a1a1a',
    borderRadius: '10px',
    padding: '1.5rem',
    minHeight: '260px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: state.darkMode ? '1px solid #333' : '1px solid #dcdcdc',
    boxShadow: '0 3px 8px rgba(0, 0, 0, 0.06)'
  };

  let cardBody;
  if (isGallery) {
    cardBody = (
      <div className="gallery-mini-grid">
        {galleryImages.map((img, idx) => (
          <img key={idx} src={img.url} alt={img.caption} title={img.caption} />
        ))}
      </div>
    );
  } else {
    cardBody = (
      <div>
        <p style={{ fontSize: '0.92rem', lineHeight: '1.5', marginBottom: '0.75rem' }}>{summary}</p>
        <ul style={{ paddingLeft: '1.1rem', fontSize: '0.85rem', opacity: 0.9 }}>
          {highlights.map((item, idx) => (
            <li key={idx} style={{ marginBottom: '0.3rem' }}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <div>
        <h3
          style={{
            textAlign: 'center',
            fontSize: '1.05rem',
            marginBottom: '1rem',
            color: state.darkMode ? '#f2a900' : '#003366'
          }}
        >
          {number} {title}
        </h3>
        {cardBody}
      </div>

      <button
        onClick={() => onSelect({ number, title, summary, highlights, isGallery, galleryImages })}
        style={{
          marginTop: '1.2rem',
          padding: '0.45rem 0.8rem',
          borderRadius: '6px',
          border: 'none',
          backgroundColor: '#003366',
          color: '#ffffff',
          cursor: 'pointer',
          fontSize: '0.85rem',
          fontWeight: '600'
        }}
      >
        Expand Section
      </button>
    </div>
  );
};

export default ProfileCard;
