'use client'

import { Search, ListFilter, Tag, Warehouse } from 'lucide-react';
import { Ingredient } from '../lib/types';
import CustomSelect from './CustomSelect';

interface IngredientSearchAndFilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filterType: keyof Pick<Ingredient, 'status' | 'storageLocation' | 'tags'>, value: string) => void;
  statuses: string[];
  storageLocations: string[];
  tags: string[];
  filters: { status: string; storageLocation: string; tags: string };
}

export default function IngredientSearchAndFilter({ onSearch, onFilterChange, statuses, storageLocations, tags, filters }: IngredientSearchAndFilterProps) {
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
                    <CustomSelect
                        options={[{ value: '', label: 'All Statuses' }, ...statuses.map(s => ({ value: s, label: s }))]} 
                        value={filters.status}
                        onChange={(value) => onFilterChange('status', value)}
                        placeholder="All Statuses"
                    />
                    <ListFilter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                     <CustomSelect
                        options={[{ value: '', label: 'All Storage Locations' }, ...storageLocations.map(l => ({ value: l, label: l }))]} 
                        value={filters.storageLocation}
                        onChange={(value) => onFilterChange('storageLocation', value)}
                        placeholder="All Storage Locations"
                    />
                    <Warehouse className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                    <CustomSelect
                        options={[{ value: '', label: 'All Tags' }, ...tags.map(t => ({ value: t, label: t }))]} 
                        value={filters.tags}
                        onChange={(value) => onFilterChange('tags', value)}
                        placeholder="All Tags"
                    />
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>
        </div>
    </div>
  );
}
