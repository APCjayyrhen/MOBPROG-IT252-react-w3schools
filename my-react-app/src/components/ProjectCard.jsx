import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? '#ffffff' : '#fff8e7',
    color: '#121212',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p><small>Course: {course}</small></p>
      <p>Tech: {techStack.join(', ')}</p>
      <p style={{ margin: '10px 0', fontWeight: 'bold', color: isCompleted ? 'green' : '#b26a00' }}>
        {isCompleted ? 'Completed' : 'In Progress'}
      </p>
      <button onClick={() => onSelect(title)}>View Details</button>
    </div>
  );
};

export default ProjectCard;
