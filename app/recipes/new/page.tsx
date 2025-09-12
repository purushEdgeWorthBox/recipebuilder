'use client'

import { useRouter } from 'next/navigation';
import RecipeForm from '../../../components/RecipeForm';
import { createRecipe } from '../../../lib/recipes';

export default function NewRecipePage() {
  const router = useRouter();

  const handleSave = async (recipeData) => {
    try {
      await createRecipe(recipeData);
      router.push('/recipes');
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Create New Recipe</h1>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <RecipeForm onSave={handleSave} initialData={null} onDelete={null} />
        </div>
      </div>
    </div>
  );
}
