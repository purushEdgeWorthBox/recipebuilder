'use client'

import { useRouter } from 'next/navigation';
import IngredientForm from '../../../components/IngredientForm';
import { Ingredient } from '../../../lib/types';
import { createIngredient } from '../../../lib/ingredients';
import { useRef } from 'react';

export default function NewIngredientPage() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSave = async (ingredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await createIngredient(ingredientData);
      router.push('/ingredients');
    } catch (error) {
      console.error('Failed to create ingredient:', error);
    }
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formRef.current) {
        // This is a bit of a hack to trigger the form inside the component
        // A better solution would be to lift the state up
        const saveButton = formRef.current.querySelector('button.bg-green-600');
        if (saveButton) {
            (saveButton as HTMLButtonElement).click();
        }
    }
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Create New Ingredient</h1>
        <div className="bg-white shadow-lg rounded-lg p-8">
            <form onSubmit={handleSubmit} ref={formRef}>
                <IngredientForm onSave={handleSave} initialData={null} />
            </form>
        </div>
      </div>
    </div>
  );
}
