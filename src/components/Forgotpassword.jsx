import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css'; // Using same CSS file

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate password reset process
    alert('Password reset link has been sent to your email!');
    setIsSubmitted(true);
    setFormData({
      email: ''
    });
  };

  return (
    <div className="login">
      <div className="login-card">
        {/* Left side - Image */}
        <div className="login-image">
          <img 
            src="https://images.unsplash.com/photo-1611606063065-87c4bb4b539e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Fsb24lMjBzZWN1cml0eXxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80" 
            alt="Security and recovery" 
          />
        </div>

        {/* Right side - Form */}
        <div className="login-form-container">
          <h1>Reset Your Password</h1>
          <p className="subtitle">
            {isSubmitted 
              ? "Check your email for reset instructions" 
              : "Enter your email to receive a reset link"
            }
          </p>
          
          {!isSubmitted ? (
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your registered email"
                />
                <p className="helper-text">
                  We'll send you a link to reset your password
                </p>
              </div>

              <button type="submit" className="login-btn">
                Send Reset Link
              </button>
            </form>
          ) : (
            <div className="success-message">
              <div className="success-icon">
                <span>✓</span>
              </div>
              <h3>Check Your Email</h3>
              <p>We've sent a password reset link to your email address. Please check your inbox and follow the instructions.</p>
              
              <div className="resend-section">
                <p>Didn't receive the email?</p>
                <button 
                  className="resend-btn"
                  onClick={() => setIsSubmitted(false)}
                >
                  Resend Reset Link
                </button>
              </div>
            </div>
          )}

          <div className="login-footer">
            <p>
              Remember your password? <Link to="/login">Back to Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;