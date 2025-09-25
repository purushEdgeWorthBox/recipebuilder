'use client'

import { Search, ListFilter, Tag, Warehouse } from 'lucide-react';
import { Ingredient } from '../lib/types';

interface IngredientSearchAndFilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filterType: keyof Pick<Ingredient, 'status' | 'storageLocation' | 'tags'>, value: string) => void;
  statuses: string[];
  storageLocations: string[];
  tags: string[];
}

export default function IngredientSearchAndFilter({ onSearch, onFilterChange, statuses, storageLocations, tags }: IngredientSearchAndFilterProps) {
  return (
    <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
                <div className="relative">
                <input
                    type="text"
                    placeholder="Search ingredients..."
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>
            <div className="md:col-span-3 flex items-center justify-end space-x-4">
                <div className="relative">
                    <select
                        onChange={(e) => onFilterChange('status', e.target.value)}
                        className="w-full md:w-auto pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md appearance-none"
                    >
                        <option value="">All Statuses</option>
                        {statuses.map((status, index) => <option key={`${status}-${index}`} value={status}>{status}</option>)}
                    </select>
                    <ListFilter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                    <select
                        onChange={(e) => onFilterChange('storageLocation', e.target.value)}
                        className="w-full md:w-auto pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md appearance-none"
                    >
                        <option value="">All Storage Locations</option>
                        {storageLocations.map((location, index) => <option key={`${location}-${index}`} value={location}>{location}</option>)}
                    </select>
                    <Warehouse className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                    <select
                        onChange={(e) => onFilterChange('tags', e.target.value)}
                        className="w-full md:w-auto pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md appearance-none"
                    >
                        <option value="">All Tags</option>
                        {tags.map((tag, index) => <option key={`${tag}-${index}`} value={tag}>{tag}</option>)}
                    </select>
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>
        </div>
    </div>
  );
}
