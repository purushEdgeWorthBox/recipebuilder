'use client'

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { getRecipes } from '../../lib/recipes';
import RecipeCard from '../../components/RecipeCard';
import SearchAndFilter from '../../components/SearchAndFilter';
import { Recipe } from '../../lib/types';
import { Plus } from 'lucide-react';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ cuisineType: string; difficulty: string }>({ cuisineType: '', difficulty: '' });

  useEffect(() => {
    const fetchRecipes = async () => {
      const fetchedRecipes = await getRecipes();
      setRecipes(fetchedRecipes);
    };

    fetchRecipes();
  }, []);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const searchMatch = searchTerm.trim() === '' ||
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (recipe.description && recipe.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const cuisineMatch = !filters.cuisineType || recipe.cuisineType === filters.cuisineType;
      const difficultyMatch = !filters.difficulty || recipe.difficulty === filters.difficulty;

      return searchMatch && cuisineMatch && difficultyMatch;
    });
  }, [recipes, searchTerm, filters]);

  const cuisineTypes = useMemo(() => Array.from(new Set(recipes.map(r => r.cuisineType).filter((c): c is string => !!c))), [recipes]);
  const difficulties = useMemo(() => Array.from(new Set(recipes.map(r => r.difficulty))), [recipes]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Discover Recipes</h1>
                <p className="mt-2 text-xl text-gray-500">Your culinary adventure starts here.</p>
            </div>
            <Link href="/recipes/new">
                <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-300">
                    <Plus className="-ml-1 mr-2 h-5 w-5" />
                    Add Recipe
                </button>
            </Link>
        </div>

        <SearchAndFilter
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          cuisineTypes={cuisineTypes}
          difficulties={difficulties as ("Easy" | "Medium" | "Hard")[]}
        />

        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-800">No Recipes Found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or filters. Happy cooking!</p>
          </div>
        )}
      </div>
    </div>
  );
}
