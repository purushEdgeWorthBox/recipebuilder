'use client'

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import IngredientForm from '../../../../components/IngredientForm';
import { getIngredient, updateIngredient, deleteIngredient } from '../../../../lib/ingredients';
import { Ingredient } from '../../../../lib/types';

export default function EditIngredientPage() {
  const { id } = useParams();
  const router = useRouter();
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof id === 'string') {
      getIngredient(id).then(data => {
        setIngredient(data);
        setLoading(false);
      });
    }
  }, [id]);

  const handleSave = async (ingredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (typeof id === 'string') {
        await updateIngredient(id, ingredientData);
        router.push(`/ingredients/${id}`);
    }
  };

  const handleDelete = async () => {
    if (typeof id === 'string' && window.confirm('Are you sure you want to delete this ingredient?')) {
      await deleteIngredient(id);
      router.push('/ingredients');
    }
  };

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <p className="text-gray-500">Loading ingredient...</p>
        </div>
    );
  }

  if (!ingredient) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Ingredient not found</h1>
            </div>
        </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Edit Ingredient</h1>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <IngredientForm onSave={handleSave} initialData={ingredient} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
}
