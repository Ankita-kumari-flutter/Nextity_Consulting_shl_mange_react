import React, { useState } from 'react';
import './ApplyNow.css';

const ApplyNow = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
    alert('Thank you for your interest! Our counselor will get in touch with you.');
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: ''
    });
  };

  return (
    <div className="apply-now">
      <div className="apply-header">
        <h2>Apply Now</h2>
        <p>Please provide the information below, and our counselor will get in touch with you.</p>
      </div>

      <form className="apply-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="fullName">Full Name *</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="phoneNumber">Phone Number *</label>
          <div className="phone-field">
            <select className="country-select">
              <option value="+91">US +1</option>
              <option value="+1">IN +91</option>
              <option value="+44">UK +44</option>
            </select>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              placeholder="Phone number"
            />
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="email">Email Id *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="consent-text">
          <input type="checkbox" id="consent" required />
          <label htmlFor="consent">
            By submitting this form, you agree that the counselor can contact you with updates & notifications via Email, SMS, WhatsApp, and Voice Calls are the Privacy Policy. This consent will supersede any registration for DNC / NDNC.
          </label>
        </div>

        <button type="submit" className="btn-submit-apply">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ApplyNow;
