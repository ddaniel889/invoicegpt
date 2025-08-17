import React, { useState, useRef, useEffect, forwardRef } from 'react';
import styles from './input.module.css';

const Input = forwardRef(({
  type = 'text',
  value = '',
  onChange = () => {},
  onBlur = () => {},
  onFocus = () => {},
  onKeyDown = () => {},
  onKeyUp = () => {},
  placeholder = '',
  disabled = false,
  readOnly = false,
  required = false,
  error = false,
  errorMessage = '',
  successMessage = '',
  helperText = '',
  label = '',
  className = '',
  inputClassName = '',
  maxLength = null,
  minLength = null,
  min = null,
  max = null,
  step = null,
  pattern = null,
  autoComplete = 'off',
  autoFocus = false,
  tabIndex = null,
  name = '',
  id = '',
  // Dynamic features
  autoResize = false, // For textarea
  showCharCount = false,
  formatValue = null, // Function to format display value
  parseValue = null, // Function to parse input value
  mask = null, // Input mask pattern
  prefix = '',
  suffix = '',
  icon = null,
  iconPosition = 'left', // 'left' | 'right'
  onIconClick = () => {},
  // Validation
  validate = null, // Custom validation function
  validateOnChange = false,
  validateOnBlur = true,
  // Size variants
  size = 'medium', // 'small' | 'medium' | 'large'
  variant = 'default', // 'default' | 'filled' | 'outlined'
  // Additional props for specific input types
  rows = 3, // For textarea
  cols = null, // For textarea
  multiple = false, // For file input
  accept = null, // For file input
  capture = null, // For file input
  list = null, // For datalist
  // Custom renderers
  leftAddon = null,
  rightAddon = null,
}, ref) => {
  const [internalValue, setInternalValue] = useState(value);
  const [focused, setFocused] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  // Use forwarded ref or internal ref
  const elementRef = ref || (type === 'textarea' ? textareaRef : inputRef);

  // Update internal value when prop value changes
  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  // Auto-resize textarea
  useEffect(() => {
    if (autoResize && type === 'textarea' && elementRef.current) {
      const element = elementRef.current;
      element.style.height = 'auto';
      element.style.height = `${element.scrollHeight}px`;
    }
  }, [internalValue, autoResize, type]);

  // Apply input mask
  const applyMask = (inputValue, maskPattern) => {
    if (!maskPattern) return inputValue;
    
    let maskedValue = '';
    let inputIndex = 0;
    
    for (let i = 0; i < maskPattern.length && inputIndex < inputValue.length; i++) {
      const maskChar = maskPattern[i];
      const inputChar = inputValue[inputIndex];
      
      if (maskChar === '9') {
        if (/\d/.test(inputChar)) {
          maskedValue += inputChar;
          inputIndex++;
        } else {
          break;
        }
      } else if (maskChar === 'A') {
        if (/[a-zA-Z]/.test(inputChar)) {
          maskedValue += inputChar.toUpperCase();
          inputIndex++;
        } else {
          break;
        }
      } else if (maskChar === 'a') {
        if (/[a-zA-Z]/.test(inputChar)) {
          maskedValue += inputChar.toLowerCase();
          inputIndex++;
        } else {
          break;
        }
      } else if (maskChar === '*') {
        maskedValue += inputChar;
        inputIndex++;
      } else {
        maskedValue += maskChar;
      }
    }
    
    return maskedValue;
  };

  // Custom validation
  const runValidation = (val) => {
    if (validate) {
      const result = validate(val);
      if (typeof result === 'string') {
        setValidationError(result);
        return false;
      } else if (typeof result === 'boolean') {
        setValidationError(result ? '' : 'Invalid value');
        return result;
      }
    }
    setValidationError('');
    return true;
  };

  // Handle value change
  const handleChange = (e) => {
    let newValue = e.target.value;
    
    // Apply mask if provided
    if (mask) {
      newValue = applyMask(newValue.replace(/\D/g, ''), mask);
    }
    
    // Apply parse function if provided
    if (parseValue) {
      newValue = parseValue(newValue);
    }
    
    setInternalValue(newValue);
    
    // Validate on change if enabled
    if (validateOnChange) {
      runValidation(newValue);
    }
    
    // Call parent onChange
    onChange({
      ...e,
      target: {
        ...e.target,
        value: newValue
      }
    });
  };

  // Handle focus
  const handleFocus = (e) => {
    setFocused(true);
    onFocus(e);
  };

  // Handle blur
  const handleBlur = (e) => {
    setFocused(false);
    
    // Validate on blur if enabled
    if (validateOnBlur) {
      runValidation(internalValue);
    }
    
    onBlur(e);
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Get display value
  const getDisplayValue = () => {
    if (formatValue && !focused) {
      return formatValue(internalValue);
    }
    return internalValue;
  };

  // Get character count
  const getCharCount = () => {
    const current = internalValue?.length || 0;
    const max = maxLength || '∞';
    return `${current}/${max}`;
  };

  // Determine if there's an error
  const hasError = error || !!validationError || !!errorMessage;
  const displayErrorMessage = validationError || errorMessage;

  // Get input type
  const getInputType = () => {
    if (type === 'password') {
      return showPassword ? 'text' : 'password';
    }
    return type;
  };

  // Common input props
  const commonProps = {
    value: getDisplayValue(),
    onChange: handleChange,
    onFocus: handleFocus,
    onBlur: handleBlur,
    onKeyDown,
    onKeyUp,
    placeholder,
    disabled,
    readOnly,
    required,
    maxLength,
    minLength,
    min,
    max,
    step,
    pattern,
    autoComplete,
    autoFocus,
    tabIndex,
    name,
    id: id || name,
    className: `${styles.input} ${styles[size]} ${styles[variant]} ${hasError ? styles.error : ''} ${focused ? styles.focused : ''} ${disabled ? styles.disabled : ''} ${readOnly ? styles.readOnly : ''} ${inputClassName}`,
    ref: elementRef
  };

  // Render input element based on type
  const renderInputElement = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={autoResize ? 1 : rows}
            cols={cols}
            style={autoResize ? { resize: 'none', overflow: 'hidden' } : {}}
          />
        );
      
      case 'file':
        return (
          <input
            {...commonProps}
            type="file"
            multiple={multiple}
            accept={accept}
            capture={capture}
          />
        );
      
      case 'select':
        return (
          <select {...commonProps}>
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {/* Options should be passed as children */}
          </select>
        );
      
      default:
        return (
          <input
            {...commonProps}
            type={getInputType()}
            list={list}
          />
        );
    }
  };

  return (
    <div className={`${styles.inputContainer} ${styles[size]} ${className}`}>
      {label && (
        <label htmlFor={id || name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={`${styles.inputWrapper} ${focused ? styles.focused : ''} ${hasError ? styles.error : ''}`}>
        {leftAddon && (
          <div className={styles.leftAddon}>
            {leftAddon}
          </div>
        )}
        
        {prefix && (
          <span className={styles.prefix}>{prefix}</span>
        )}
        
        {icon && iconPosition === 'left' && (
          <button
            type="button"
            className={`${styles.icon} ${styles.leftIcon}`}
            onClick={onIconClick}
            tabIndex={-1}
          >
            {icon}
          </button>
        )}
        
        <div className={styles.inputContent}>
          {renderInputElement()}
        </div>
        
        {type === 'password' && (
          <button
            type="button"
            className={`${styles.icon} ${styles.rightIcon} ${styles.passwordToggle}`}
            onClick={togglePasswordVisibility}
            tabIndex={-1}
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        )}
        
        {icon && iconPosition === 'right' && type !== 'password' && (
          <button
            type="button"
            className={`${styles.icon} ${styles.rightIcon}`}
            onClick={onIconClick}
            tabIndex={-1}
          >
            {icon}
          </button>
        )}
        
        {suffix && (
          <span className={styles.suffix}>{suffix}</span>
        )}
        
        {rightAddon && (
          <div className={styles.rightAddon}>
            {rightAddon}
          </div>
        )}
      </div>
      
      <div className={styles.messageContainer}>
        {hasError && displayErrorMessage && (
          <div className={styles.errorMessage}>
            {displayErrorMessage}
          </div>
        )}
        
        {!hasError && successMessage && (
          <div className={styles.successMessage}>
            {successMessage}
          </div>
        )}
        
        {!hasError && !successMessage && helperText && (
          <div className={styles.helperText}>
            {helperText}
          </div>
        )}
        
        {showCharCount && (maxLength || type === 'textarea') && (
          <div className={styles.charCount}>
            {getCharCount()}
          </div>
        )}
      </div>
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
