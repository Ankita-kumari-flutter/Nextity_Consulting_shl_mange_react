import React, { useState } from 'react';
import './RegistrationModal.css';

const RegistrationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    phoneNumber: '',
    otp: ['', '', '', '', '', '']
  });
  const [step, setStep] = useState(1); // 1: form, 2: otp, 3: success
  const [countryCode, setCountryCode] = useState('+91');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...formData.otp];
      newOtp[index] = value;
      setFormData(prev => ({ ...prev, otp: newOtp }));

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleGetOtp = () => {
    if (formData.phoneNumber) {
      setStep(2);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate OTP verification
    setStep(3);
    setTimeout(() => {
      onClose();
      setStep(1);
      setFormData({
        email: '',
        fullName: '',
        phoneNumber: '',
        otp: ['', '', '', '', '', '']
      });
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <h2>Registration</h2>
          {step === 1 && <p>Please provide the information below to register</p>}
          {step === 3 && <p>Registration completed successfully.<br/>Please log in using your Login ID to proceed with the application form.</p>}
        </div>

        {step === 3 && (
          <div className="success-message">
            <p>Use this ID to <a href="#" className="login-link">Login here</a>.</p>
          </div>
        )}

        {step !== 3 && (
          <form className="registration-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Id *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <div className="phone-input-group">
                <select 
                  className="country-code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  <option value="+91">IN +91</option>
                  <option value="+1">US +1</option>
                  <option value="+44">UK +44</option>
                </select>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                  placeholder="Phone number"
                />
                {step === 1 && (
                  <button 
                    type="button" 
                    className="btn-get-otp"
                    onClick={handleGetOtp}
                  >
                    Get OTP
                  </button>
                )}
              </div>
            </div>

            {step === 2 && (
              <div className="form-group">
                <label>Enter OTP *</label>
                <div className="otp-inputs">
                  {formData.otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="otp-input"
                    />
                  ))}
                </div>
              </div>
            )}

            <button type="submit" className="btn-submit">
              Submit
            </button>
          </form>
        )}

        <div className="modal-image">
          <div className="graduates-image"></div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
