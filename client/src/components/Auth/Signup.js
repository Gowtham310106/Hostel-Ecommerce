import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { validateForm, validators } from '../../utils/validators';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';

const Signup = () => {
  const { signup, loading } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    room: '',
    hostel_block: '',
    gender: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hostelBlocks = [
    { value: 'A', label: 'Block A (Girls)', gender: 'female' },
    { value: 'B', label: 'Block B (Girls)', gender: 'female' },
    { value: 'C', label: 'Block C (Boys)', gender: 'male' },
    { value: 'D', label: 'Block D (Boys)', gender: 'male' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Auto-set gender based on hostel block
    if (name === 'hostel_block') {
      const selectedBlock = hostelBlocks.find(block => block.value === value);
      if (selectedBlock) {
        setFormData(prev => ({
          ...prev,
          gender: selectedBlock.gender
        }));
      }
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationRules = {
      name: [
        { validator: validators.isRequired, message: 'Name is required' },
        { validator: validators.isValidName, message: 'Invalid name format' }
      ],
      email: [
        { validator: validators.isRequired, message: 'Email is required' },
        { validator: validators.isValidEmail, message: 'Invalid email format' }
      ],
      phone: [
        { validator: validators.isRequired, message: 'Phone number is required' },
        { validator: validators.isValidPhone, message: 'Invalid phone number format' }
      ],
      password: [
        { validator: validators.isRequired, message: 'Password is required' },
        { validator: validators.isValidPassword, message: 'Password must be at least 8 characters with uppercase, lowercase, and number' }
      ],
      confirmPassword: [
        { validator: validators.isRequired, message: 'Please confirm your password' },
        { validator: (value) => value === formData.password, message: 'Passwords do not match' }
      ],
      room: [
        { validator: validators.isRequired, message: 'Room number is required' },
        { validator: validators.isValidRoom, message: 'Invalid room format (e.g., A-101)' }
      ],
      hostel_block: [
        { validator: validators.isRequired, message: 'Hostel block is required' }
      ]
    };

    const validation = validateForm(formData, validationRules);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Additional validation for room and block consistency
    const roomBlock = formData.room.charAt(0).toUpperCase();
    if (roomBlock !== formData.hostel_block) {
      setErrors({ room: 'Room number must match the selected hostel block' });
      return;
    }

    setIsSubmitting(true);
    try {
      const { confirmPassword, ...signupData } = formData;
      const result = await signup(signupData);
      if (!result.success) {
        setErrors({ general: result.error });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Creating account..." />;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join Hostel Mart today</p>
        </div>

        {errors.general && (
          <div className="alert alert-error">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className={`form-control ${errors.name ? 'error' : ''}`}
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.name && (
              <div className="error-message">{errors.name}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.email && (
              <div className="error-message">{errors.email}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className={`form-control ${errors.phone ? 'error' : ''}`}
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.phone && (
              <div className="error-message">{errors.phone}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Hostel Block</label>
            <select
              name="hostel_block"
              className={`form-control ${errors.hostel_block ? 'error' : ''}`}
              value={formData.hostel_block}
              onChange={handleChange}
              disabled={isSubmitting}
            >
              <option value="">Select your hostel block</option>
              {hostelBlocks.map(block => (
                <option key={block.value} value={block.value}>
                  {block.label}
                </option>
              ))}
            </select>
            {errors.hostel_block && (
              <div className="error-message">{errors.hostel_block}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Room Number</label>
            <input
              type="text"
              name="room"
              className={`form-control ${errors.room ? 'error' : ''}`}
              placeholder="e.g., A-101, B-205, C-301"
              value={formData.room}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.room && (
              <div className="error-message">{errors.room}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password ? 'error' : ''}`}
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.password && (
              <div className="error-message">{errors.password}</div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.confirmPassword && (
              <div className="error-message">{errors.confirmPassword}</div>
            )}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-full-width"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner size="small" text="" />
                <span style={{ marginLeft: '8px' }}>Creating Account...</span>
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account?</p>
          <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
