'use client'

import { Search } from 'lucide-react';
import React from 'react';

interface SearchAndActionsProps {
  onSearch: (searchTerm: string) => void;
  placeholder: string;
  children?: React.ReactNode;
}

export default function SearchAndActions({ onSearch, placeholder, children }: SearchAndActionsProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-1/3">
          <input
            type="text"
            placeholder={placeholder}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
        <div className="flex items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
