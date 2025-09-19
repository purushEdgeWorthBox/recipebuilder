'use client'

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import RecipeForm from '../../../../components/RecipeForm';
import { getRecipe, updateRecipe, deleteRecipe } from '../../../../lib/recipes';
import { Recipe } from '../../../../lib/types';

export default function EditRecipePage() {
  const { id } = useParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof id === 'string') {
      const fetchRecipe = async () => {
        try {
          const fetchedRecipe = await getRecipe(id);
          setRecipe(fetchedRecipe);
        } catch (error) {
          console.error('Failed to fetch recipe:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchRecipe();
    }
  }, [id]);

  const handleSave = async (recipeData: Partial<Recipe>) => {
    if (typeof id === 'string') {
        try {
            await updateRecipe(id, recipeData);
            router.push(`/recipes/${id}`);
        } catch (error) {
            console.error('Failed to update recipe:', error);
        }
    }
  };

  const handleDelete = async () => {
    if (typeof id === 'string' && window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        router.push('/recipes');
      } catch (error) {
        console.error('Failed to delete recipe:', error);
      }
    }
  };

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500">Loading recipe...</p>
        </div>
    );
  }

  if (!recipe) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Recipe not found</h1>
            </div>
        </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Edit Recipe</h1>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <RecipeForm onSave={handleSave} initialData={recipe} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}
