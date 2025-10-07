export const validators = {
    // Email validation
    isValidEmail: (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },
  
    // Password validation
    isValidPassword: (password) => {
      // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
      return passwordRegex.test(password);
    },
  
    // Phone number validation (Indian format)
    isValidPhone: (phone) => {
      const phoneRegex = /^[6-9]\d{9}$/;
      return phoneRegex.test(phone.replace(/\D/g, ''));
    },
  
    // Room number validation
    isValidRoom: (room) => {
      // Format: A-101, B-205, C-301, D-405
      const roomRegex = /^[ABCD]-[1-5]\d{2}$/;
      return roomRegex.test(room.toUpperCase());
    },
  
    // Hostel block validation
    isValidHostelBlock: (block, gender) => {
      const blockUpper = block.toUpperCase();
      if (gender === 'female') {
        return blockUpper === 'A' || blockUpper === 'B';
      } else if (gender === 'male') {
        return blockUpper === 'C' || blockUpper === 'D';
      }
      return false;
    },
  
    // Name validation
    isValidName: (name) => {
      return name && name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
    },
  
    // Required field validation
    isRequired: (value) => {
      return value && value.toString().trim().length > 0;
    },
  
    // Minimum length validation
    minLength: (value, min) => {
      return value && value.toString().length >= min;
    },
  
    // Maximum length validation
    maxLength: (value, max) => {
      return !value || value.toString().length <= max;
    },
  
    // Numeric validation
    isNumeric: (value) => {
      return !isNaN(value) && !isNaN(parseFloat(value));
    },
  
    // Positive number validation
    isPositiveNumber: (value) => {
      return validators.isNumeric(value) && parseFloat(value) > 0;
    }
  };
  
  // Form validation helper
  export const validateForm = (data, rules) => {
    const errors = {};
  
    Object.keys(rules).forEach(field => {
      const value = data[field];
      const fieldRules = rules[field];
  
      fieldRules.forEach(rule => {
        if (typeof rule === 'function') {
          const result = rule(value);
          if (result !== true) {
            errors[field] = result;
          }
        } else if (typeof rule === 'object') {
          const { validator, message } = rule;
          if (!validator(value)) {
            errors[field] = message;
          }
        }
      });
    });
  
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  };
  