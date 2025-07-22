import { ChevronDownIcon } from '@heroicons/react/24/outline';
import React, { useEffect, useRef, useState } from 'react';
import { FaCheck } from 'react-icons/fa';

interface OptionMenuProps {
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  value: string;
  searchable?: boolean;
  noDefault?: boolean;
  placeholder?: string;
  disabled?: boolean;
}

const OptionMenu: React.FC<OptionMenuProps> = ({
  options = [],
  onChange,
  value,
  searchable = false,
  noDefault = false,
  placeholder = 'Selecione...',
  disabled = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (options.length > 0 && !value && !noDefault) {
      onChange(options[0].value);
    }
  }, [options, onChange, value, noDefault]);

  useEffect(() => {
    setFilteredOptions(
      options.filter((option) => option.label.toLowerCase().includes(searchTerm.toLowerCase())),
    );
  }, [searchTerm, options]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (val: string) => {
    onChange(val);
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={menuRef}>
      <button
        type="button"
        disabled={disabled}
        className={`w-full px-3 py-2 border rounded-md bg-white text-gray-900 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-primary transition disabled:opacity-60 disabled:cursor-not-allowed ${isOpen ? 'ring-2 ring-primary' : ''}`}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="truncate flex items-center gap-2">
          {options.find((option) => option.value === value)?.label || <span className="text-gray-400">{placeholder}</span>}
          {value && <FaCheck className="text-primary" />}
        </span>
        <ChevronDownIcon className={`w-5 h-5 ml-2 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute left-0 mt-1 w-full bg-white border rounded-md shadow-lg z-20 max-h-60 overflow-y-auto animate-fade-in">
          {searchable && (
            <div className="p-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary text-gray-900 bg-white"
                autoFocus
              />
            </div>
          )}
          {filteredOptions.length === 0 && (
            <div className="p-2 text-gray-400 text-sm bg-white">Nenhuma opção encontrada</div>
          )}
          {filteredOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              tabIndex={0}
              onClick={() => handleSelect(option.value)}
              className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-gray-100 focus:bg-gray-100 transition cursor-pointer ${option.value === value ? 'bg-gray-100 font-semibold text-primary' : 'text-gray-900 bg-white'}`}
            >
              <span className="truncate">{option.label}</span>
              {option.value === value && <FaCheck className="text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default OptionMenu;
