import { useState } from 'react';
import Swal from 'sweetalert2';
import '../styles/FormComponent.css';

const FormComponent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    city: '',
    contactNumber: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Individual field validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim() && value.trim().length >= 3 && /^[a-zA-Z\s]*$/.test(value);
      case 'email':
        return value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      case 'gender':
        return value !== '';
      case 'city':
        return value.trim() && value.trim().length >= 2 && /^[a-zA-Z\s]*$/.test(value);
      case 'contactNumber':
        return value && /^\d{10}$/.test(value);
      case 'password':
        return (
          value &&
          value.length >= 8 &&
          /(?=.*[a-z])/.test(value) &&
          /(?=.*[A-Z])/.test(value) &&
          /(?=.*\d)/.test(value) &&
          /(?=.*[@$!%*?&])/.test(value)
        );
      case 'confirmPassword':
        return value && value === formData.password;
      default:
        return false;
    }
  };

  // Validation rules
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    } else if (!/^[a-zA-Z\s]*$/.test(formData.name)) {
      newErrors.name = 'Name can only contain letters and spaces';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Please select a gender';
    }

    // City validation
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    } else if (formData.city.trim().length < 2) {
      newErrors.city = 'City must be at least 2 characters';
    } else if (!/^[a-zA-Z\s]*$/.test(formData.city)) {
      newErrors.city = 'City can only contain letters and spaces';
    }

    // Contact Number validation
    if (!formData.contactNumber) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (!/^\d+$/.test(formData.contactNumber)) {
      newErrors.contactNumber = 'Contact number must contain only digits';
    } else if (formData.contactNumber.length !== 10) {
      newErrors.contactNumber = 'Contact number must be exactly 10 digits';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one lowercase letter';
    } else if (!/(?=.*[A-Z])/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one digit';
    } else if (!/(?=.*[@$!%*?&])/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one special character (@$!%*?&)';
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Only allow digits for contact number
    if (name === 'contactNumber' && !/^\d*$/.test(value)) {
      return;
    }
    
    // Limit contact number to 10 digits
    if (name === 'contactNumber' && value.length > 10) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate individual field on blur
    const isValid = validateField(name, value);
    if (isValid) {
      // Remove error for this field if it's now valid
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted successfully:', formData);
      
      // Show SweetAlert success message
      Swal.fire({
        title: 'Success!',
        html: `<div style="text-align: left;">
          <p><strong>Registration Completed Successfully!</strong></p>
          <p style="margin: 10px 0;"><strong>Name:</strong> ${formData.name}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> ${formData.email}</p>
          <p style="margin: 10px 0;"><strong>Gender:</strong> ${formData.gender}</p>
          <p style="margin: 10px 0;"><strong>City:</strong> ${formData.city}</p>
          <p style="margin: 10px 0;"><strong>Contact:</strong> ${formData.contactNumber}</p>
        </div>`,
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#6fa896',
        didClose: () => {
          // Reset form after alert is closed
          setFormData({
            name: '',
            email: '',
            gender: '',
            city: '',
            contactNumber: '',
            password: '',
            confirmPassword: ''
          });
          setTouched({});
          setErrors({});
        }
      });
    } else {
      // Show error alert if validation fails
      Swal.fire({
        title: 'Validation Error!',
        text: 'Please fix all errors before submitting.',
        icon: 'error',
        confirmButtonText: 'OK',
        confirmButtonColor: '#e74c3c'
      });
      
      setErrors(newErrors);
      // Mark all fields as touched to show errors
      const allTouched = Object.keys(formData).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {});
      setTouched(allTouched);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      gender: '',
      city: '',
      contactNumber: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
    setTouched({});
  };

  return (
    <div className="form-container">
      {/* Header */}
      <div className="form-header">
        <h1>Registration Form</h1>
        <p>Create your account by filling in the details below</p>
      </div>

      {/* Main Content */}
      <div className="form-content">
        <div className="form-wrapper">
          <form onSubmit={handleSubmit} className="form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your full name"
              className={`form-input ${
                touched.name && errors.name ? 'input-error' : ''
              } ${
                touched.name && !errors.name && validateField('name', formData.name) ? 'input-valid' : ''
              }`}
            />
            {touched.name && errors.name && (
              <p className="error-message">{errors.name}</p>
            )}
            {touched.name && validateField('name', formData.name) && (
              <p className="success-check">✓ Valid name</p>
            )}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
              className={`form-input ${
                touched.email && errors.email ? 'input-error' : ''
              } ${
                touched.email && !errors.email && validateField('email', formData.email) ? 'input-valid' : ''
              }`}
            />
            {touched.email && errors.email && (
              <p className="error-message">{errors.email}</p>
            )}
            {touched.email && validateField('email', formData.email) && (
              <p className="success-check">✓ Valid email</p>
            )}
          </div>

          {/* Gender Field */}
          <div className="form-group">
            <label htmlFor="gender" className="form-label">
              Gender <span className="required">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`form-input ${
                touched.gender && errors.gender ? 'input-error' : ''
              } ${
                touched.gender && !errors.gender && validateField('gender', formData.gender) ? 'input-valid' : ''
              }`}
            >
              <option value="">Select a gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {touched.gender && errors.gender && (
              <p className="error-message">{errors.gender}</p>
            )}
            {touched.gender && validateField('gender', formData.gender) && (
              <p className="success-check">✓ Gender selected</p>
            )}
          </div>

          {/* City Field */}
          <div className="form-group">
            <label htmlFor="city" className="form-label">
              City <span className="required">*</span>
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your city"
              className={`form-input ${
                touched.city && errors.city ? 'input-error' : ''
              } ${
                touched.city && !errors.city && validateField('city', formData.city) ? 'input-valid' : ''
              }`}
            />
            {touched.city && errors.city && (
              <p className="error-message">{errors.city}</p>
            )}
            {touched.city && validateField('city', formData.city) && (
              <p className="success-check">✓ Valid city</p>
            )}
          </div>

          {/* Contact Number Field */}
          <div className="form-group">
            <label htmlFor="contactNumber" className="form-label">
              Contact Number <span className="required">*</span>
            </label>
            <input
              type="text"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter 10-digit contact number"
              maxLength="10"
              inputMode="numeric"
              className={`form-input ${
                touched.contactNumber && errors.contactNumber ? 'input-error' : ''
              } ${
                touched.contactNumber && !errors.contactNumber && validateField('contactNumber', formData.contactNumber) ? 'input-valid' : ''
              }`}
            />
            {touched.contactNumber && errors.contactNumber && (
              <p className="error-message">{errors.contactNumber}</p>
            )}
            {touched.contactNumber && validateField('contactNumber', formData.contactNumber) && (
              <p className="success-check">✓ Valid contact number</p>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password <span className="required">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a strong password"
              className={`form-input ${
                touched.password && errors.password ? 'input-error' : ''
              } ${
                touched.password && !errors.password && validateField('password', formData.password) ? 'input-valid' : ''
              }`}
            />
            {formData.password && (
              <div className="password-requirements">
                <p className="requirements-title">Password Requirements:</p>
                <ul className="requirements-list">
                  <li className={formData.password.length >= 8 ? 'valid' : 'invalid'}>
                    At least 8 characters
                  </li>
                  <li className={/(?=.*[a-z])/.test(formData.password) ? 'valid' : 'invalid'}>
                    At least one lowercase letter
                  </li>
                  <li className={/(?=.*[A-Z])/.test(formData.password) ? 'valid' : 'invalid'}>
                    At least one uppercase letter
                  </li>
                  <li className={/(?=.*\d)/.test(formData.password) ? 'valid' : 'invalid'}>
                    At least one digit
                  </li>
                  <li className={/(?=.*[@$!%*?&])/.test(formData.password) ? 'valid' : 'invalid'}>
                    At least one special character (@$!%*?&)
                  </li>
                </ul>
              </div>
            )}
            {touched.password && errors.password && (
              <p className="error-message">{errors.password}</p>
            )}
            {touched.password && validateField('password', formData.password) && (
              <p className="success-check">✓ Strong password</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password <span className="required">*</span>
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-enter your password"
              className={`form-input ${
                touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''
              } ${
                touched.confirmPassword && !errors.confirmPassword && validateField('confirmPassword', formData.confirmPassword) ? 'input-valid' : ''
              }`}
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <p className="error-message">{errors.confirmPassword}</p>
            )}
            {validateField('confirmPassword', formData.confirmPassword) && (
              <p className="success-check">✓ Passwords match</p>
            )}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button type="submit" className="btn btn-submit">
              Submit
            </button>
            <button type="reset" onClick={handleReset} className="btn btn-reset">
              Reset
            </button>
          </div>

          <p className="form-note">
            <span className="required">*</span> All fields are required
          </p>
        </form>
      </div>
    </div>

    {/* Footer */}
    <div className="form-footer">
      <p>
        &copy; 2026 Registration Form. All rights reserved. | 
        <a href="#privacy"> Privacy Policy</a> | 
        <a href="#terms"> Terms & Conditions</a>
      </p>
    </div>
    </div>
  );
};

export default FormComponent;
