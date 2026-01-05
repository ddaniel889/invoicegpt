import React, { useState, useEffect, useCallback, useRef } from 'react';
function debounce(func, delay) {
  let timeoutId;
  const debounced = function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };

  debounced.cancel = () => clearTimeout(timeoutId);
  return debounced;
}

const TextareaNews = React.memo(
  ({ value: externalValue, onChange, onKeyDown, placeholder = "Start writing what you are looking for..." }) => {
    const [immediateValue, setImmediateValue] = useState(externalValue || '');
    const debouncedOnChange = useRef(
      debounce((val) => {
        onChange?.(val);
      }, 200)
    ).current;


    const handleChange = useCallback((e) => {
      const newValue = e.target.value;
      setImmediateValue(newValue);
      debouncedOnChange(newValue);
    }, [debouncedOnChange]);


    useEffect(() => {
      if (externalValue !== immediateValue) {
        setImmediateValue(externalValue || '');
      }
    }, [externalValue]);

    useEffect(() => {
      return () => {
        debouncedOnChange.cancel();
      };
    }, [debouncedOnChange]);

    return (
      <textarea
        spellCheck={false}
        value={immediateValue}
        onChange={handleChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        style={{ width: '100%', padding: '8px', fontSize: '14px', lineHeight: '1.5' }}
        rows={4}
      />
    );
  },
  (prevProps, nextProps) => {
    // Solo re-renderiza si las funciones o el valor externo cambian
    return (
      prevProps.value === nextProps.value &&
      prevProps.onChange === nextProps.onChange &&
      prevProps.onKeyDown === nextProps.onKeyDown &&
      prevProps.placeholder === nextProps.placeholder
    );
  }
);

TextareaNews.displayName = 'TextareaNews';

export default TextareaNews;