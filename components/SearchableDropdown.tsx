'use client'

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface DropdownItem {
  value: string;
  label: string;
}

interface SearchableDropdownProps {
  label: string;
  placeholder: string;
  items: DropdownItem[];
  onSelect: (value: string) => void;
}

export default function SearchableDropdown({ label, placeholder, items, onSelect }: SearchableDropdownProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredItems = items.filter(item =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (value: string) => {
    onSelect(value);
    const selectedItem = items.find(i => i.value === value);
    setSearchTerm(selectedItem?.label || '');
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="mt-1 relative">
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 sm:text-sm"
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 flex items-center pr-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <ChevronDown className="h-5 w-5 text-gray-400" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <div
                key={item.value}
                onClick={() => handleSelect(item.value)}
                className="relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 hover:bg-green-100"
              >
                {item.label}
              </div>
            ))
          ) : (
            <div className="relative cursor-default select-none py-2 px-4 text-gray-500">
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  );
}
