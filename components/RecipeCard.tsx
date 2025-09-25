'use client'

import Link from 'next/link';
import { Recipe, RecipeStatus } from '../lib/types';
import { Clock, Users, BarChart, Soup, Edit, Trash2, Bot, UserCheck, ShieldCheck } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onDelete: (id: string) => void;
}

const statusIndicator: { [key in RecipeStatus]: { text: string; bg: string; icon: React.ReactNode } } = {
  draft: { text: 'text-gray-800', bg: 'bg-gray-200', icon: <Edit className="h-4 w-4" /> },
  'bot validated': { text: 'text-blue-800', bg: 'bg-blue-100', icon: <Bot className="h-4 w-4" /> },
  'taste tested': { text: 'text-yellow-800', bg: 'bg-yellow-100', icon: <UserCheck className="h-4 w-4" /> },
  approved: { text: 'text-green-800', bg: 'bg-green-100', icon: <ShieldCheck className="h-4 w-4" /> },
};

export default function RecipeCard({ recipe, onDelete }: RecipeCardProps) {
  const totalTime = Number(recipe.prepTime || 0) + Number(recipe.cookTime || 0);
  const currentStatus = statusIndicator[recipe.status];

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 ease-in-out group">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <Link href={`/recipes/${recipe.id}`} className="block">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">{recipe.title}</h3>
          </Link>
          <div className={`flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${currentStatus.bg} ${currentStatus.text}`}>
            {currentStatus.icon}
            <span className="ml-1.5">{recipe.status}</span>
          </div>
        </div>
        <p className="text-gray-500 mt-2 text-sm h-10 overflow-hidden">{recipe.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
          <div className="flex items-center"><Clock className="h-4 w-4 mr-2 text-green-500" /> {totalTime} min</div>
          <div className="flex items-center"><Users className="h-4 w-4 mr-2 text-green-500" /> {recipe.servings} servings</div>
          <div className="flex items-center"><BarChart className="h-4 w-4 mr-2 text-green-500" /> {recipe.difficulty}</div>
          <div className="flex items-center"><Soup className="h-4 w-4 mr-2 text-green-500" /> {recipe.cuisineType}</div>
        </div>
      </div>
      <div className="bg-gray-50 px-5 py-3 flex justify-end items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Link href={`/recipes/${recipe.id}/edit`} className="text-gray-500 hover:text-green-600 transition-colors">
          <Edit className="h-5 w-5" />
        </Link>
        <button onClick={() => onDelete(recipe.id)} className="text-gray-500 hover:text-red-600 transition-colors">
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
