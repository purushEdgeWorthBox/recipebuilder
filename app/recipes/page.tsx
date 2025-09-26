'use client'

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { PlusCircle, Search, ListFilter, ChefHat, Salad } from 'lucide-react';
import { getRecipes, deleteRecipe } from '../../lib/recipes';
import { Recipe, RecipeStatus, RecipeDifficulty } from '../../lib/types';
import RecipeCard from '../../components/RecipeCard';
import CustomSelect from '../../components/CustomSelect';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ difficulty: RecipeDifficulty | 'all', status: RecipeStatus | 'all', cuisineType: string }>({ difficulty: 'all', status: 'all', cuisineType: 'all' });

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetchedRecipes = await getRecipes();
        setRecipes(fetchedRecipes);
      } catch (error) {
        console.error("Failed to fetch recipes:", error);
      } finally {
        setLoading(false);
      }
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
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase());

      const difficultyMatch = filters.difficulty === 'all' || recipe.difficulty === filters.difficulty;
      const statusMatch = filters.status === 'all' || recipe.status === filters.status;
      const cuisineMatch = filters.cuisineType === 'all' || recipe.cuisineType === filters.cuisineType;

      return searchMatch && difficultyMatch && statusMatch && cuisineMatch;
    });
  }, [recipes, searchTerm, filters]);

  const difficulties: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];
  const statuses: RecipeStatus[] = ['draft', 'bot validated', 'taste tested', 'approved'];
  const cuisines = useMemo(() => Array.from(new Set(recipes.map(r => r.cuisineType))), [recipes]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        const updatedRecipes = recipes.filter(r => r.id !== id);
        setRecipes(updatedRecipes);
      } catch (error) {
        console.error("Failed to delete recipe:", error);
      }
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><p>Loading recipes...</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-900">Your Recipes</h1>
          {/* <Link href="/recipes/new" >
          <button className="cursor-pointer inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105">
           <PlusCircle className="-ml-1 mr-3 h-6 w-6" />
           New Recipe
           </button>
          </Link> */}
        </div>

        <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                    <div className="relative">
                    <input
                        type="text"
                        placeholder="Search recipes..."
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                </div>
                <div className="md:col-span-3 flex items-center justify-end space-x-4">
                    <div className="relative">
                        <CustomSelect
                            options={[{ value: 'all', label: 'All Difficulties' }, ...difficulties.map(d => ({ value: d, label: d }))]} 
                            value={filters.difficulty} 
                            onChange={(value) => handleFilterChange('difficulty', value)}
                            placeholder="Select Difficulty"
                        />
                        <ChefHat className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>

                    <div className="relative">
                         <CustomSelect
                            options={[{ value: 'all', label: 'All Statuses' }, ...statuses.map(s => ({ value: s, label: s }))]} 
                            value={filters.status} 
                            onChange={(value) => handleFilterChange('status', value)}
                            placeholder="Select Status"
                        />
                        <ListFilter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>

                    <div className="relative">
                        <CustomSelect
                            options={[{ value: 'all', label: 'All Cuisines' }, ...cuisines.map(c => ({ value: c, label: c }))]} 
                            value={filters.cuisineType} 
                            onChange={(value) => handleFilterChange('cuisineType', value)}
                            placeholder="Select Cuisine"
                        />
                        <Salad className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </div>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-gray-500">No recipes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
