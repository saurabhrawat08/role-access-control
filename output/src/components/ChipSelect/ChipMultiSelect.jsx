import { useEffect, useRef, useState } from "react";
import { X, ChevronDown } from "lucide-react";
import "./ChipMultiSelect.css";

function ChipMultiSelect({ options = [], selectedValues = [], onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const availableOptions = options.filter(
    (option) => !selectedValues.includes(option)
  );

  const handleToggle = (option) => {
    onChange?.([...selectedValues, option]);
  };

  const handleRemove = (event, option) => {
    event.stopPropagation();
    onChange?.(selectedValues.filter((value) => value !== option));
  };

  return (
    <div className="chipMultiSelect" ref={rootRef}>
      <button
        type="button"
        className="chipMultiSelect__control"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        <div className="chipMultiSelect__chips">
          {selectedValues.length === 0 && (
            <span className="chipMultiSelect__placeholder">Select...</span>
          )}
          {selectedValues.map((value) => (
            <span key={value} className="chipMultiSelect__chip">
              {value}
              <X size={12} onClick={(event) => handleRemove(event, value)} />
            </span>
          ))}
        </div>
        <ChevronDown size={14} className="chipMultiSelect__caret" />
      </button>

      {isOpen && (
        <ul className="chipMultiSelect__menu">
          {availableOptions.length === 0 ? (
            <li className="chipMultiSelect__empty">No more options</li>
          ) : (
            availableOptions.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  className="chipMultiSelect__option"
                  onClick={() => handleToggle(option)}
                >
                  {option}
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default ChipMultiSelect;
