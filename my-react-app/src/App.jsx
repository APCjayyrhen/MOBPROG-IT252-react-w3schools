import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const PROJECTS = [
  { id: 1, title: 'Campus Facility Tracker', course: 'WEBPROG', techStack: ['React', 'Vite', 'CSS'], isCompleted: true },
  { id: 2, title: 'PetCare Console App', course: 'OOP / JAVA', techStack: ['Java', 'ArrayList'], isCompleted: true },
  { id: 3, title: 'Cloud Cost Estimator', course: 'CLOUD / SYSARCH', techStack: ['React', 'AWS'], isCompleted: false }
];

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode ? 'Portfolio (Dark)' : 'Portfolio (Light)';
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div style={{
      backgroundColor: state.darkMode ? '#121212' : '#f9f9f9',
      color: state.darkMode ? '#ffffff' : '#121212',
      minHeight: '100vh'
    }}>
      <LegacyBadge />

      <nav className={headerStyles.navbar}>
        <h2>Student Portfolio</h2>
        <div>
          <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Projects</Link>
          <Link to="/contact" style={{ color: 'white', marginRight: '15px' }}>Contact</Link>
          <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
            {state.darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <div style={{ marginBottom: '1rem' }}>
                <button onClick={() => handleFilterChange('ALL')}>All Projects</button>
                <button onClick={() => handleFilterChange('COMPLETED')} style={{ marginLeft: '10px' }}>Completed Only</button>
                {isPending && <span> Filtering...</span>}
              </div>

              <div className="project-grid">
                {filteredProjects.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    {...proj}
                    onSelect={handleSelectProject}
                  />
                ))}
              </div>
            </>
          } />

          <Route path="/contact" element={
            <Suspense fallback={<div>Loading Contact Form...</div>}>
              <ContactForm />
            </Suspense>
          } />
        </Routes>
      </main>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
