'use client'

import { useEffect, useState, useMemo } from 'react';
import { getRecipes } from '../../lib/recipes';
import RecipeCard from '../../components/RecipeCard';
import SearchAndFilter from '../../components/SearchAndFilter';

interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisineType: string;
  difficulty: string;
}

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ cuisineType: '', difficulty: '' });

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetchedRecipes = await getRecipes();
        setRecipes(fetchedRecipes as Recipe[]);
      } catch (error) {
        console.error('Failed to fetch recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const searchMatch = searchTerm.trim() === '' || 
                            recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const cuisineMatch = !filters.cuisineType || recipe.cuisineType === filters.cuisineType;
      const difficultyMatch = !filters.difficulty || recipe.difficulty === filters.difficulty;

      return searchMatch && cuisineMatch && difficultyMatch;
    });
  }, [recipes, searchTerm, filters]);

  const cuisineTypes = useMemo(() => Array.from(new Set(recipes.map(r => r.cuisineType))).filter(Boolean), [recipes]);
  const difficulties = useMemo(() => Array.from(new Set(recipes.map(r => r.difficulty))).filter(Boolean), [recipes]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Discover Recipes</h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">Your culinary adventure starts here.</p>
        </div>
        
        <SearchAndFilter 
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          cuisineTypes={cuisineTypes}
          difficulties={difficulties}
        />

        {loading ? (
          <div className="text-center">
            <p className="text-gray-500">Loading recipes...</p>
          </div>
        ) : filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
