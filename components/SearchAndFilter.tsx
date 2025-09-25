'use client'

import { Search, ChefHat, BarChart2 } from 'lucide-react';
import { Recipe } from '../lib/types';

interface SearchAndFilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filterType: keyof Pick<Recipe, 'cuisineType' | 'difficulty'>, value: string) => void;
  cuisineTypes: string[];
  difficulties: ("Easy" | "Medium" | "Hard")[];
}

export default function SearchAndFilter({ onSearch, onFilterChange, cuisineTypes, difficulties }: SearchAndFilterProps) {
  return (
    <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
                <div className="relative">
                <input
                    type="text"
                    placeholder="Search recipes..."
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>
            <div className="md:col-span-2 flex items-center justify-end space-x-4">
                <div className="relative">
                    <select
                        onChange={(e) => onFilterChange('cuisineType', e.target.value)}
                        className="w-full md:w-auto pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md appearance-none"
                    >
                        <option value="">All Cuisines</option>
                        {cuisineTypes.map((cuisine, index) => <option key={`${cuisine}-${index}`} value={cuisine}>{cuisine}</option>)}
                    </select>
                    <ChefHat className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                    <select
                        onChange={(e) => onFilterChange('difficulty', e.target.value)}
                        className="w-full md:w-auto pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md appearance-none"
                    >
                        <option value="">All Difficulties</option>
                        {difficulties.map((difficulty, index) => <option key={`${difficulty}-${index}`} value={difficulty}>{difficulty}</option>)}
                    </select>
                    <BarChart2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
            </div>
        </div>
    </div>
  );
}
