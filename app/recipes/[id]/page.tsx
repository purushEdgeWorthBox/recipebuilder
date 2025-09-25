'use client'

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getRecipe, updateRecipeStatus } from '../../../lib/recipes';
import { ChevronLeft, Edit, Clock, Users, BarChart, Soup, Thermometer, PenSquare, CheckCircle } from 'lucide-react';
import { Recipe, Step, RecipeIngredient, RecipeStatus } from '../../../lib/types';
import StatusStepper from '../../../components/StatusStepper';

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number | undefined;
}

export default function RecipeDetailsPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const fetchRecipe = async () => {
        try {
          const fetchedRecipe = await getRecipe(id as string);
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

  const handleStatusChange = async (newStatus: RecipeStatus) => {
    if (recipe) {
      try {
        await updateRecipeStatus(recipe.id, newStatus);
        setRecipe({ ...recipe, status: newStatus });
      } catch (error) {
        console.error("Failed to update recipe status:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 animate-pulse">Loading recipe...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Recipe not found</h1>
          <Link href="/recipes" className="text-green-600 hover:underline flex items-center justify-center">
            <ChevronLeft className="w-5 h-5 mr-2" />
            Back to Recipes
          </Link>
        </div>
      </div>
    );
  }

  const totalTime = Number(recipe.prepTime || 0) + Number(recipe.cookTime || 0);

  const InfoCard: React.FC<InfoCardProps> = ({ icon, label, value }) => (
    <div className="bg-gray-100 rounded-lg p-4 flex items-center">
      <div className="bg-green-100 p-2 rounded-full mr-4">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
              <div className="flex-1">
                <p className="text-base font-semibold text-green-600 uppercase tracking-wide">{recipe.cuisineType}</p>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-1">{recipe.title}</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl">{recipe.description}</p>
              </div>
              <div className="mt-6 md:mt-0 md:ml-6 flex-shrink-0 flex gap-3">
                <Link href="/recipes" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors shadow-sm">
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Back
                </Link>
                <Link href={`/recipes/${id}/edit`} className="inline-flex items-center px-4 py-2 border border-transparent rounded-full text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors shadow-sm">
                  <Edit className="w-5 h-5 mr-2" />
                  Edit Recipe
                </Link>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
              <InfoCard icon={<Clock className="w-6 h-6 text-green-600" />} label="Total Time" value={`${totalTime} min`} />
              <InfoCard icon={<Users className="w-6 h-6 text-green-600" />} label="Servings" value={recipe.servings} />
              <InfoCard icon={<BarChart className="w-6 h-6 text-green-600" />} label="Difficulty" value={recipe.difficulty} />
              <InfoCard icon={<Soup className="w-6 h-6 text-green-600" />} label="Cuisine" value={recipe.cuisineType} />
              <InfoCard icon={<CheckCircle className="w-6 h-6 text-green-600" />} label="Status" value={recipe.status} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - Ingredients & Notes */}
              <div className="lg:col-span-1 space-y-10">
                <StatusStepper currentStatus={recipe.status} onStatusChange={handleStatusChange} />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Ingredients</h2>
                  <ul className="space-y-4">
                    {recipe.ingredients.map((ing: RecipeIngredient, index: number) => (
                      <li key={`${ing.ingredientId}-${index}`} className="flex items-start">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                        <div className="flex-1">
                          <Link href={`/ingredients/${ing.ingredientId}`} className="hover:underline">
                            <span className="font-semibold text-gray-800 hover:text-green-600">{ing.quantity}{ing.unit} {ing.name}</span>
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                {recipe.notes && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center"><PenSquare className="w-6 h-6 mr-3 text-green-600"/>Chef's Notes</h2>
                    <div className="bg-gray-100 rounded-lg p-5">
                      <p className="text-gray-600 whitespace-pre-wrap">{recipe.notes}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Steps */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Cooking Instructions</h2>
                <div className="space-y-8 border-l-3 border-green-500 pl-8">
                  {recipe.steps.map((step: Step, index: number) => (
                    <div key={index} className="relative group">
                      <div className="absolute -left-10 w-4 h-4 bg-white border-2 border-green-500 rounded-full top-2 transition-all duration-300 group-hover:scale-125"></div>
                      <p className="text-sm font-semibold text-green-600 uppercase">Step {step.stepNumber}</p>
                      <p className="text-gray-600 mt-2">{step.instruction}</p>
                      <div className="flex items-center text-sm text-gray-500 mt-3 space-x-6">
                        {step.duration && <span className="flex items-center"><Clock className="w-4 h-4 mr-2"/> {step.duration} sec</span>}
                        {step.temperature && <span className="flex items-center"><Thermometer className="w-4 h-4 mr-2"/> {step.temperature}°C</span>}
                      </div>
                      {step.notes && <p className="text-sm text-gray-500 mt-2 italic">Note: {step.notes}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
