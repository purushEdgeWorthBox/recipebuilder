'use client'

import { useEffect, useState, useMemo } from 'react';
import { ingredients as allIngredients } from '../../lib/ingredients';
import IngredientCard from '../../components/IngredientCard';
import IngredientSearchAndFilter from '../../components/IngredientSearchAndFilter';
import { Ingredient } from '../../lib/types';

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ status: string; storageLocation: string; tags: string }>({ status: '', storageLocation: '', tags: '' });

  useEffect(() => {
    setIngredients(allIngredients);
  }, []);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const filteredIngredients = useMemo(() => {
    return ingredients.filter(ingredient => {
      const searchMatch = searchTerm.trim() === '' ||
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ingredient.description && ingredient.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const statusMatch = !filters.status || ingredient.status === filters.status;
      const storageLocationMatch = !filters.storageLocation || ingredient.storageLocation === filters.storageLocation;
      const tagsMatch = !filters.tags || (ingredient.tags && ingredient.tags.includes(filters.tags));

      return searchMatch && statusMatch && storageLocationMatch && tagsMatch;
    });
  }, [ingredients, searchTerm, filters]);

  const statuses = useMemo(() => Array.from(new Set(ingredients.map(i => i.status))), [ingredients]);
  const storageLocations = useMemo(() => Array.from(new Set(ingredients.map(i => i.storageLocation))), [ingredients]);
  const allTags = useMemo(() => Array.from(new Set(ingredients.flatMap(i => i.tags || []))), [ingredients]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Ingredients</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Manage your ingredients here.</p>
        </div>

        <IngredientSearchAndFilter
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          statuses={statuses}
          storageLocations={storageLocations}
          tags={allTags}
        />

        {filteredIngredients.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredIngredients.map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-800">No Ingredients Found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
