'use client'

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ingredients } from '../../../lib/ingredients';
import { ChevronLeft, Edit } from 'lucide-react';
import { Ingredient } from '../../../lib/types';

export default function IngredientDetailsPage() {
  const { id } = useParams();
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundIngredient = ingredients.find(i => i.id === id);
      setIngredient(foundIngredient || null);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 animate-pulse">Loading ingredient...</p>
      </div>
    );
  }

  if (!ingredient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Ingredient not found</h1>
          <Link href="/ingredients" className="text-blue-600 hover:underline flex items-center justify-center">
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back to Ingredients
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
              <div className="flex-1">
                <p className="text-base font-semibold text-blue-600 uppercase tracking-wide">{ingredient.storageLocation}</p>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-1">{ingredient.name}</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl">{ingredient.description}</p>
              </div>
              <div className="mt-6 md:mt-0 md:ml-6 flex-shrink-0 flex gap-3">
                <Link href="/ingredients" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Back
                </Link>
                <Link href={`/ingredients/${id}/edit`} className="inline-flex items-center px-4 py-2 border border-transparent rounded-full text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm">
                  <Edit className="w-5 h-5 mr-2" />
                  Edit Ingredient
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-sm text-gray-500 font-medium">Status</p>
                    <p className="text-lg font-bold text-gray-900">{ingredient.status}</p>
                </div>
                <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-sm text-gray-500 font-medium">Unit</p>
                    <p className="text-lg font-bold text-gray-900">{ingredient.unit}</p>
                </div>
                <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-sm text-gray-500 font-medium">Concentration</p>
                    <p className="text-lg font-bold text-gray-900">{ingredient.concentration}</p>
                </div>
                <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-sm text-gray-500 font-medium">Storage Location</p>
                    <p className="text-lg font-bold text-gray-900">{ingredient.storageLocation}</p>
                </div>
                {ingredient.hasExpiry && ingredient.expiryDate && (
                    <div className="bg-gray-100 rounded-lg p-4">
                        <p className="text-sm text-gray-500 font-medium">Expiry Date</p>
                        <p className="text-lg font-bold text-gray-900">{new Date(ingredient.expiryDate).toLocaleDateString()}</p>
                    </div>
                )}
                {ingredient.shelfLifeInHours && (
                    <div className="bg-gray-100 rounded-lg p-4">
                        <p className="text-sm text-gray-500 font-medium">Shelf Life</p>
                        <p className="text-lg font-bold text-gray-900">{ingredient.shelfLifeInHours} hours</p>
                    </div>
                )}
                {ingredient.storageTemperature && (
                    <div className="bg-gray-100 rounded-lg p-4">
                        <p className="text-sm text-gray-500 font-medium">Storage Temperature</p>
                        <p className="text-lg font-bold text-gray-900">{ingredient.storageTemperature}°C</p>
                    </div>
                )}
                {ingredient.tags && ingredient.tags.length > 0 && (
                    <div className="md:col-span-2 bg-gray-100 rounded-lg p-4">
                        <p className="text-sm text-gray-500 font-medium">Tags</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {ingredient.tags.map(tag => (
                                <span key={tag} className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">{tag}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
