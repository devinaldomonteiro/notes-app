import React, { useEffect, useRef, useState } from "react";

type Option = {
  label: string;
  value: string;
  color: string;
};

type CategoryDropdownProps = {
  options?: Option[];
  value?: string;
  onChange?: (value: string) => void;
};

export default function CategoryDropdown({
  options = [],
  value,
  onChange,
}: CategoryDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(options[0]?.value ?? "");
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedValue = value ?? internalValue;
  const selectedOption =
    options.find((option) => option.value === selectedValue) ?? options[0];

  const handleSelect = (nextValue: string) => {
    if (onChange) {
      onChange(nextValue);
    } else {
      setInternalValue(nextValue);
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="category-dropdown"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="category-dropdown-button"
      >
        <span className="category-dropdown-label">
          <span 
            className="category-dropdown-label-icon"
            style={{ backgroundColor: selectedOption?.color }}
          />
          {selectedOption?.label}
        </span>

        <svg
          width="24"
          height="24"
          viewBox="0 0 20 20"
          fill="none"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <path
            d="M4 7L10 13L16 7"
            stroke="#957139"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="category-dropdown-overlay">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className="category-dropdown-overlay-item"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#F7F1E6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <span className="category-dropdown-overlay-item-icon" style={{ backgroundColor: option.color }} />
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}