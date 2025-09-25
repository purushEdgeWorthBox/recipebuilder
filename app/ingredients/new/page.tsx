'use client'

import { useRouter } from 'next/navigation';
import IngredientForm from '../../../components/IngredientForm';
import { Ingredient } from '../../../lib/types';
import { addIngredient } from '../../../lib/ingredients';

export default function NewIngredientPage() {
  const router = useRouter();

  const handleSave = async (ingredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await addIngredient(ingredientData);
      router.push('/ingredients');
    } catch (error) {
      console.error('Failed to create ingredient:', error);
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Create New Ingredient</h1>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <IngredientForm onSave={handleSave} initialData={null} />
        </div>
      </div>
    </div>
  );
}
