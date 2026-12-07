import React, { useState, useRef, forwardRef } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.6rem',
      marginBottom: '0.9rem',
      borderRadius: '6px',
      border: '1px solid #ccc'
    }}
  />
));

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'OJT / Internship',
    message: '',
    requestResume: false,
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
    alert(`Thank you, ${formData.name}! Your ${formData.inquiryType} inquiry has been recorded.`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '550px', margin: '1rem auto' }}>
      <h2 style={{ marginBottom: '0.5rem' }}>Connect with Micael</h2>
      <p style={{ marginBottom: '1rem', fontSize: '0.92rem' }}>
        Open for OJT opportunities in Makati CBD, project collaborations, or peer feedback.
      </p>

      <button
        type="button"
        onClick={() => nameInputRef.current.focus()}
        style={{
          marginBottom: '0.75rem',
          padding: '0.35rem 0.7rem',
          fontSize: '0.8rem',
          cursor: 'pointer'
        }}
      >
        Focus Name Field
      </button>

      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Your Name / Company"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <div style={{ marginBottom: '0.9rem' }}>
        <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: '600' }}>Purpose:</label>
        <select
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          style={{ width: '100%', padding: '0.55rem', borderRadius: '6px' }}
        >
          <option value="OJT / Internship">OJT / Internship Opportunity</option>
          <option value="APC Collab">APC Hackathon / Org Collab</option>
          <option value="Peer Review">MOBPROG Peer Evaluation</option>
        </select>
      </div>

      <div style={{ marginBottom: '0.9rem' }}>
        <span style={{ fontWeight: '600', marginRight: '10px' }}>Preferred Reply:</span>
        <label style={{ marginRight: '12px' }}>
          <input
            type="radio"
            name="contactMethod"
            value="Email"
            checked={formData.contactMethod === 'Email'}
            onChange={handleChange}
          />{' '}
          Email
        </label>
        <label>
          <input
            type="radio"
            name="contactMethod"
            value="LinkedIn"
            checked={formData.contactMethod === 'LinkedIn'}
            onChange={handleChange}
          />{' '}
          LinkedIn
        </label>
      </div>

      <textarea
        name="message"
        rows="4"
        placeholder="Write your message here..."
        value={formData.message}
        onChange={handleChange}
        required
        style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', marginBottom: '0.75rem' }}
      />

      <div style={{ marginBottom: '1rem' }}>
        <label>
          <input
            type="checkbox"
            name="requestResume"
            checked={formData.requestResume}
            onChange={handleChange}
          />{' '}
          Send me a copy of Micael's Resume (PDF)
        </label>
      </div>

      <button
        type="submit"
        style={{
          padding: '0.6rem 1.4rem',
          backgroundColor: '#003366',
          color: '#f2a900',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
