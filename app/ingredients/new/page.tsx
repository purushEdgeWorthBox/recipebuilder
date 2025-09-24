'use client'

import { useRouter } from 'next/navigation';
import IngredientForm from '../../../components/IngredientForm';
import { Ingredient } from '../../../lib/types';

export default function NewIngredientPage() {
  const router = useRouter();

  const handleSave = async (ingredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      // In a real app, you'd call a function to save the data, e.g.:
      // await createIngredient(ingredientData);
      console.log('Saving ingredient:', ingredientData);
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
