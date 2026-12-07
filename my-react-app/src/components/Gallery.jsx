import React, { useState } from 'react';
import Modal from './Modal';

const Gallery = () => {
  const [activePhoto, setActivePhoto] = useState(null);

  const photos = [
    { id: 1, url: 'https://placehold.co/600x400/003366/f2a900?text=APC+Campus', title: 'APC Campus', description: 'Asia Pacific College in Magallanes, Makati City.' },
    { id: 2, url: 'https://placehold.co/600x400/1a1a1a/ffffff?text=Dev+Workspace', title: 'Dev Setup', description: 'React, Vite, and full-stack coding setup.' },
    { id: 3, url: 'https://placehold.co/600x400/004d99/ffffff?text=IT252+Project', title: 'IT252 Build', description: 'MOBPROG midterm React portfolio project.' },
    { id: 4, url: 'https://placehold.co/600x400/f2a900/003366?text=Tech+Goals', title: 'OJT Ready', description: 'Preparing for Makati CBD software internships.' }
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem' }}>Picture Gallery</h2>
      <p style={{ marginBottom: '1rem', fontSize: '0.92rem' }}>Click any image to preview it inside a React Portal modal.</p>

      <div className="profile-grid">
        {photos.map((photo) => (
          <div
            key={photo.id}
            onClick={() =>
              setActivePhoto({
                number: photo.id,
                title: photo.title,
                summary: photo.description,
                isGallery: true,
                galleryImages: [{ url: photo.url, caption: photo.title }]
              })
            }
            style={{ cursor: 'pointer', borderRadius: '10px', overflow: 'hidden', border: '1px solid #ccc' }}
          >
            <img src={photo.url} alt={photo.title} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: '0.75rem', fontWeight: '600', textAlign: 'center' }}>{photo.title}</div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!activePhoto} onClose={() => setActivePhoto(null)} section={activePhoto} />
    </div>
  );
};

export default Gallery;
