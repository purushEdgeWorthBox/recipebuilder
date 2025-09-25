'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, Search } from 'lucide-react';
import { getRecipes, deleteRecipe } from '../../lib/recipes';
import { Recipe, RecipeStatus, Difficulty } from '../../lib/types';
import RecipeCard from '../../components/RecipeCard';
import CustomSelect from '../../components/CustomSelect';

const difficultyOptions: { value: Difficulty | 'all', label: string }[] = [
  { value: 'all', label: 'All Difficulties' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

const statusOptions: { value: RecipeStatus | 'all', label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'bot validated', label: 'Bot Validated' },
  { value: 'taste tested', label: 'Taste Tested' },
  { value: 'approved', label: 'Approved' },
];

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<RecipeStatus | 'all'>('all');
  const [cuisineFilter, setCuisineFilter] = useState<string>('all');

  const uniqueCuisines = [...new Set(recipes.map(recipe => recipe.cuisineType))].filter(Boolean) as string[];
  const cuisineOptions = [
    { value: 'all', label: 'All Cuisines' },
    ...uniqueCuisines.map(cuisine => ({ value: cuisine, label: cuisine }))
  ];

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetchedRecipes = await getRecipes();
        setRecipes(fetchedRecipes);
        setFilteredRecipes(fetchedRecipes);
      } catch (error) {
        console.error("Failed to fetch recipes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  useEffect(() => {
    let tempRecipes = recipes;

    if (searchQuery) {
      tempRecipes = tempRecipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (difficultyFilter !== 'all') {
      tempRecipes = tempRecipes.filter(recipe => recipe.difficulty === difficultyFilter);
    }

    if (statusFilter !== 'all') {
      tempRecipes = tempRecipes.filter(recipe => recipe.status === statusFilter);
    }

    if (cuisineFilter !== 'all') {
      tempRecipes = tempRecipes.filter(recipe => recipe.cuisineType === cuisineFilter);
    }

    setFilteredRecipes(tempRecipes);
  }, [searchQuery, difficultyFilter, statusFilter, cuisineFilter, recipes]);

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
          <Link href="/recipes/new" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105">
            <PlusCircle className="-ml-1 mr-3 h-6 w-6" />
            New Recipe
          </Link>
        </div>

        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div className="flex gap-4">
              <CustomSelect options={difficultyOptions} value={difficultyFilter} onChange={(val) => setDifficultyFilter(val as Difficulty | 'all')} />
              <CustomSelect options={statusOptions} value={statusFilter} onChange={(val) => setStatusFilter(val as RecipeStatus | 'all')} />
              <CustomSelect options={cuisineOptions} value={cuisineFilter} onChange={(val) => setCuisineFilter(val)} />
            </div>
          </div>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} onDelete={handleDelete} />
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
