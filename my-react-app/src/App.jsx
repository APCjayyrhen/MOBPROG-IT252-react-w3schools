import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProfileCard from './components/ProfileCard';
import Modal from './components/Modal';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));
const LoggedProfileCard = withLogger(ProfileCard, 'ProfileCard');

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedSection, setSelectedSection] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPending, startTransition] = useTransition();

  const profileSections = [
    {
      id: 1,
      number: '1',
      title: 'About Me',
      summary: "Hi! I'm Micael, a 2nd-year BSIT student at Asia Pacific College in Makati City.",
      highlights: ['Based in Metro Manila', 'Focused on Web & Mobile Dev', 'Building clean, responsive UIs']
    },
    {
      id: 2,
      number: '2',
      title: 'Education / Achievements',
      summary: 'Pursuing a Bachelor of Science in Information Technology at Asia Pacific College.',
      highlights: ['Asia Pacific College (2024 – Present)', 'Dean’s Lister Candidate', 'SoCIT Student Participant']
    },
    {
      id: 3,
      number: '3',
      title: 'Course',
      summary: 'BSIT – Section IT252 coursework covering mobile, web, and systems development.',
      highlights: ['MOBPROG – Mobile & React Web Programming', 'WEBPROG – Web Development', 'SYSARCH & Databases']
    },
    {
      id: 4,
      number: '4',
      title: 'IT Experience',
      summary: 'Academic and personal builds using modern JavaScript, React, and Git workflows.',
      highlights: ['React, Vite, HTML5, CSS3, & Sass', 'Git & GitHub Branch Workflows', 'Responsive UI Prototyping']
    },
    {
      id: 5,
      number: '5',
      title: 'Hobbies & Interests',
      summary: 'Tech exploration, UI/UX design, gaming, and building side projects.',
      highlights: ['Web & UI Design', 'PC & Mobile Gaming', 'Music & Tech Content']
    },
    {
      id: 6,
      number: '6',
      title: 'Goals In Life / Dream',
      summary: 'Complete my OJT in the Makati CBD and grow as a full-stack software engineer.',
      highlights: ['Makati CBD Tech OJT', 'Impactful Software Products', 'Continuous Skill Growth']
    },
    {
      id: 7,
      number: '7',
      title: 'Picture Gallery',
      summary: 'Selected photos and project snapshots.',
      isGallery: true,
      galleryImages: [
        { url: 'https://placehold.co/300x200/003366/f2a900?text=Photo+1', caption: 'Photo 1' },
        { url: 'https://placehold.co/300x200/1a1a1a/ffffff?text=Photo+2', caption: 'Photo 2' },
        { url: 'https://placehold.co/300x200/004d99/ffffff?text=Photo+3', caption: 'Photo 3' },
        { url: 'https://placehold.co/300x200/f2a900/003366?text=Photo+4', caption: 'Photo 4' }
      ]
    }
  ];

  useEffect(() => {
    document.title = state.darkMode
      ? 'Personal Profile Web Page (Dark) | Micael'
      : 'Personal Profile Web Page | Micael';
  }, [state.darkMode]);

  const filteredSections = useMemo(() => {
    if (!searchTerm.trim()) return profileSections;
    const query = searchTerm.toLowerCase();
    return profileSections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(query) ||
        sec.summary.toLowerCase().includes(query)
    );
  }, [searchTerm]);

  const handleSelectSection = useCallback((sectionData) => {
    setSelectedSection(sectionData);
  }, []);

  const handleSearch = (e) => {
    const val = e.target.value;
    startTransition(() => {
      setSearchTerm(val);
    });
  };

  return (
    <div
      style={{
        backgroundColor: state.darkMode ? '#121216' : '#ffffff',
        color: state.darkMode ? '#f5f5f5' : '#1a1a1a',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <LegacyBadge />

      <header className={`${headerStyles.headerBanner} ${state.darkMode ? headerStyles.headerDark : ''}`}>
        <h1 className={headerStyles.title}>Personal Profile Web page</h1>
        <nav className={headerStyles.navLinks}>
          <Link to="/home" className={`${headerStyles.link} ${state.darkMode ? headerStyles.linkDark : ''}`}>
            Profile
          </Link>
          <Link to="/contact" className={`${headerStyles.link} ${state.darkMode ? headerStyles.linkDark : ''}`}>
            Contact
          </Link>
          <Link to="/credits" className={`${headerStyles.link} ${state.darkMode ? headerStyles.linkDark : ''}`}>
            Resources & AI
          </Link>
          <button
            className={headerStyles.themeBtn}
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {state.darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </nav>
      </header>

      <main className="container" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Filter sections..."
                    onChange={handleSearch}
                    style={{
                      padding: '0.55rem 0.9rem',
                      borderRadius: '6px',
                      border: '1px solid #ccc',
                      width: '100%',
                      maxWidth: '340px'
                    }}
                  />
                  {isPending && <span style={{ fontSize: '0.85rem' }}>Filtering...</span>}
                </div>

                <div className="profile-grid">
                  {filteredSections.map((sec) => (
                    <LoggedProfileCard
                      key={sec.id}
                      {...sec}
                      onSelect={handleSelectSection}
                    />
                  ))}
                </div>
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />

          <Route
            path="/credits"
            element={
              <div style={{ maxWidth: '750px', margin: '1rem auto', lineHeight: '1.7' }}>
                <h2 style={{ marginBottom: '0.75rem' }}>Resource & AI Documentation</h2>
                <h3 style={{ marginTop: '1rem' }}>1. Resources Used</h3>
                <ul style={{ paddingLeft: '1.25rem', marginTop: '0.4rem' }}>
                  <li>React & Vite Documentation (react.dev / vite.dev)</li>
                  <li>React Router DOM (reactrouter.com)</li>
                  <li>Sass Documentation (sass-lang.com)</li>
                  <li>APC WEBPROG Personal Profile Prototype Layout</li>
                </ul>

                <h3 style={{ marginTop: '1.25rem' }}>2. AI Assistance</h3>
                <p style={{ marginTop: '0.4rem' }}>
                  Assisted with component structure, responsive layout, and React hooks implementation via Google Gemini.
                </p>
                <p style={{ marginTop: '0.4rem' }}>
                  <strong>AI Share Link:</strong>{' '}
                  <a
                    href="https://gemini.google.com/"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: state.darkMode ? '#f2a900' : '#003366' }}
                  >
                    [Paste Gemini Share Link Here]
                  </a>
                </p>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="apc-footer">
        <div>
          <strong>APC WEBPROG</strong> • Micael (IT252)
        </div>
        <div>
          <Link to="/credits">Resource & AI Credits</Link>
        </div>
      </footer>

      <Modal
        isOpen={!!selectedSection}
        onClose={() => setSelectedSection(null)}
        section={selectedSection}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
}
