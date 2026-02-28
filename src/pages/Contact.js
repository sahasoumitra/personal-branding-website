import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission, e.g., send data to an API
    console.log('Form Submitted:', formData);
    // You can add your form submission logic here
  };

  return (
    <div>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Message:</label>
          <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
      <h2>Contact Information</h2>
      <div>
        <h3>Email</h3>
        <p>your-email@example.com</p>
        <h3>Phone</h3>
        <p>(+1) 234-567-8900</p>
        <h3>Location</h3>
        <p>Your City, Your Country</p>
        <h3>Resume</h3>
        <a href="path-to-your-resume.pdf" target="_blank">Download Resume</a>
      </div>
    </div>
  );
}

export default Contact;