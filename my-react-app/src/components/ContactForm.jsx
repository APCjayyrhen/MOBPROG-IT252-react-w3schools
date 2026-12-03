import React, { useState, useRef } from 'react';

const CustomInput = ({ ref, ...props }) => (
  <input ref={ref} {...props} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email'
  });

  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks, ${formData.name}! Inquiry type: ${formData.inquiryType}.`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem', maxWidth: '500px' }}>
      <h3>Contact Me</h3>
      <button type="button" onClick={() => nameInputRef.current?.focus()} style={{ marginBottom: '10px' }}>
        Focus Name Input
      </button>

      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Purpose: </label>
      <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
        <option value="Internship">Internship / OJT</option>
        <option value="Collab">Project Collaboration</option>
        <option value="Freelance">Freelance Web Work</option>
      </select>

      <div style={{ margin: '10px 0' }}>
        <span>Preferred Reply: </span>
        <label>
          <input type="radio" name="contactMethod" value="Email" checked={formData.contactMethod === 'Email'} onChange={handleChange} /> Email
        </label>
        <label style={{ marginLeft: '10px' }}>
          <input type="radio" name="contactMethod" value="LinkedIn" checked={formData.contactMethod === 'LinkedIn'} onChange={handleChange} /> LinkedIn
        </label>
      </div>

      <textarea
        name="message"
        rows="4"
        placeholder="Write your message..."
        value={formData.message}
        onChange={handleChange}
        style={{ width: '100%', padding: '8px' }}
      />

      <div style={{ margin: '10px 0' }}>
        <label>
          <input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} />
          Request a copy of my resume
        </label>
      </div>

      <button type="submit">Send Message</button>
    </form>
  );
};

export default ContactForm;
